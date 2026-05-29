import hmac
import os
import re
from functools import wraps

from flask import Flask, flash, redirect, render_template, request, session, url_for
import sqlite3
from werkzeug.security import check_password_hash

app = Flask(__name__)
app.secret_key = os.environ.get("SECRET_KEY", "change-this-dev-secret")
app.config.update(
    SESSION_COOKIE_HTTPONLY=True,
    SESSION_COOKIE_SAMESITE="Lax",
)

PAYMENT_METHODS = {
    "cod": "Cash on Delivery (COD)",
    "online": "Online Payment (UPI, Credit/Debit Card)",
}

def get_db_connection():
    conn = sqlite3.connect("database.db")
    conn.row_factory = sqlite3.Row
    return conn

def ensure_database_schema():
    conn = get_db_connection()
    orders_table = conn.execute(
        "SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'orders'"
    ).fetchone()

    if not orders_table:
        conn.close()
        return

    columns = {
        column["name"]
        for column in conn.execute("PRAGMA table_info(orders)").fetchall()
    }

    if "payment_method" not in columns:
        conn.execute(
            "ALTER TABLE orders ADD COLUMN payment_method TEXT NOT NULL DEFAULT 'cod'"
        )
        conn.commit()

    if "status" not in columns:
        conn.execute(
            "ALTER TABLE orders ADD COLUMN status TEXT NOT NULL DEFAULT 'pending'"
        )
        conn.commit()

    conn.close()

def parse_price(price_str):
    clean_str = re.sub(r'[^\d.]', '', str(price_str))
    try:
        return float(clean_str)
    except ValueError:
        return 0.0

def admin_credentials_configured():
    return True

def validate_admin_credentials(username, password):
    expected_username = os.environ.get("ADMIN_USERNAME", "admin")
    if not hmac.compare_digest(username, expected_username):
        return False

    password_hash = os.environ.get("ADMIN_PASSWORD_HASH")
    if password_hash:
        return check_password_hash(password_hash, password)

    expected_password = os.environ.get("ADMIN_PASSWORD", "admin123")
    return hmac.compare_digest(password, expected_password)

def admin_redirect_target():
    target = request.args.get("next")
    is_admin_path = target == "/admin" or (target and target.startswith("/admin/"))
    if target and is_admin_path and not target.startswith("//") and target != "/admin/logout":
        return target
    return url_for("admin_dashboard")

def admin_required(view):
    @wraps(view)
    def wrapped_view(*args, **kwargs):
        if session.get("admin_authenticated"):
            return view(*args, **kwargs)

        flash("Please sign in to access the admin portal.")
        return redirect(url_for("admin_login", next=request.path))

    return wrapped_view

ensure_database_schema()

@app.route('/')
def home():
    conn = get_db_connection()
    products = conn.execute("SELECT * FROM products LIMIT 3").fetchall()
    conn.close()
    return render_template('home.html', products=products)

@app.route('/about')
def about():
    return render_template('about.html')

@app.route('/products')
def products():
    conn = get_db_connection()
    products = conn.execute("SELECT * FROM products").fetchall()
    conn.close()
    return render_template('products.html', products=products)

@app.route('/product/<int:product_id>', methods=['GET', 'POST'])
def product_detail(product_id):
    conn = get_db_connection()
    product = conn.execute("SELECT * FROM products WHERE id = ?", (product_id,)).fetchone()

    if product is None:
        conn.close()
        return "Product not found", 404

    if request.method == 'POST':
        customer_name = request.form['customer_name']
        customer_phone = request.form['customer_phone']
        customer_email = request.form['customer_email']
        address = request.form['address']
        quantity = request.form['quantity']
        notes = request.form['notes']
        payment_method = request.form.get('payment_method', '')

        if payment_method not in PAYMENT_METHODS:
            conn.close()
            flash("Please select a valid payment method.")
            return redirect(url_for('product_detail', product_id=product_id))

        conn.execute("""
            INSERT INTO orders (
                product_id,
                customer_name,
                customer_phone,
                customer_email,
                address,
                quantity,
                notes,
                payment_method
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            product_id,
            customer_name,
            customer_phone,
            customer_email,
            address,
            quantity,
            notes,
            payment_method,
        ))

        conn.commit()
        conn.close()

        flash("Your booking / order request has been submitted successfully.")
        return redirect(f'/product/{product_id}')

    conn.close()
    return render_template('product_detail.html', product=product)

@app.route('/services')
def services():
    return render_template('services.html')

@app.route('/technologies')
def technologies():
    return render_template('technologies.html')

@app.route('/contact', methods=['GET', 'POST'])
def contact():
    if request.method == 'POST':
        name = request.form['name']
        email = request.form['email']
        phone = request.form['phone']
        message = request.form['message']

        conn = get_db_connection()
        conn.execute(
            "INSERT INTO contacts (name, email, phone, message) VALUES (?, ?, ?, ?)",
            (name, email, phone, message)
        )
        conn.commit()
        conn.close()

        flash("Your message has been sent successfully.")
        return redirect('/contact')

    return render_template('contact.html')

@app.route('/info')
def info():
    return render_template('info.html')

@app.route('/admin/login', methods=['GET', 'POST'])
def admin_login():
    if request.method == 'POST':
        username = request.form.get('username', '').strip()
        password = request.form.get('password', '')

        if validate_admin_credentials(username, password):
            session.clear()
            session['admin_authenticated'] = True
            flash("Signed in to the admin portal.")
            return redirect(admin_redirect_target())

        if admin_credentials_configured():
            flash("Invalid admin username or password.")
        else:
            flash("Admin credentials are not configured on the server.")

    return render_template('admin_login.html')

@app.route('/admin/logout', methods=['POST'])
@admin_required
def admin_logout():
    session.pop('admin_authenticated', None)
    flash("Signed out of the admin portal.")
    return redirect(url_for('admin_login'))

@app.route('/admin')
@admin_required
def admin_dashboard():
    conn = get_db_connection()
    stats = conn.execute("""
        SELECT
            (SELECT COUNT(*) FROM orders) AS order_count,
            (SELECT COUNT(*) FROM contacts) AS message_count,
            (SELECT COUNT(*) FROM products) AS product_count
    """).fetchone()
    recent_orders = conn.execute("""
        SELECT orders.*, products.name AS product_name, products.price AS product_price
        FROM orders
        JOIN products ON orders.product_id = products.id
        ORDER BY orders.id DESC
        LIMIT 5
    """).fetchall()
    
    recent_orders_list = []
    for o in recent_orders:
        o_dict = dict(o)
        price_num = parse_price(o_dict.get('product_price', '0'))
        o_dict['total_price'] = price_num * o_dict.get('quantity', 1)
        recent_orders_list.append(o_dict)

    recent_messages = conn.execute("""
        SELECT * FROM contacts
        ORDER BY id DESC
        LIMIT 5
    """).fetchall()
    conn.close()
    return render_template(
        'admin_dashboard.html',
        stats=stats,
        recent_orders=recent_orders_list,
        recent_messages=recent_messages,
        payment_methods=PAYMENT_METHODS,
    )

@app.route('/admin/messages')
@admin_required
def admin_messages():
    conn = get_db_connection()
    messages = conn.execute("SELECT * FROM contacts ORDER BY id DESC").fetchall()
    conn.close()
    return render_template('admin_messages.html', messages=messages)

@app.route('/admin/orders')
@admin_required
def admin_orders():
    conn = get_db_connection()
    orders = conn.execute("""
        SELECT orders.*, products.name AS product_name, products.price AS product_price
        FROM orders
        JOIN products ON orders.product_id = products.id
        ORDER BY orders.id DESC
    """).fetchall()
    conn.close()
    
    orders_list = []
    for o in orders:
        o_dict = dict(o)
        price_num = parse_price(o_dict.get('product_price', '0'))
        o_dict['total_price'] = price_num * o_dict.get('quantity', 1)
        orders_list.append(o_dict)

    return render_template(
        'admin_orders.html',
        orders=orders_list,
        payment_methods=PAYMENT_METHODS,
    )

@app.route('/admin/orders/<int:order_id>/approve', methods=['POST'])
@admin_required
def admin_order_approve(order_id):
    conn = get_db_connection()
    conn.execute("UPDATE orders SET status = 'approved' WHERE id = ?", (order_id,))
    conn.commit()
    conn.close()
    flash(f"Order #{order_id} approved successfully.")
    
    target = request.form.get("next") or request.referrer or url_for('admin_orders')
    return redirect(target)

def print_startup_links(port):
    print(f"User Site: http://localhost:{port}", flush=True)
    print(f"Admin Portal: http://localhost:{port}/admin", flush=True)

def run_server():
    port = int(os.environ.get("PORT", 5000))
    debug = os.environ.get("FLASK_DEBUG", "1") != "0"

    from flask import cli
    import werkzeug.serving

    original_log = werkzeug.serving._log

    def filtered_log(log_type, message, *args, **kwargs):
        if isinstance(message, str) and "Press CTRL+C to quit" in message:
            return
        original_log(log_type, message, *args, **kwargs)

    cli.show_server_banner = lambda *args, **kwargs: None
    werkzeug.serving.BaseWSGIServer.log_startup = lambda self: None
    werkzeug.serving._log = filtered_log

    print_startup_links(port)
    app.run(
        host="localhost",
        port=port,
        debug=debug,
        use_reloader=False,
    )

if __name__ == '__main__':
    run_server()
