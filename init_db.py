import sqlite3

conn = sqlite3.connect("database.db")
cursor = conn.cursor()

cursor.execute("DROP TABLE IF EXISTS products")
cursor.execute("DROP TABLE IF EXISTS contacts")
cursor.execute("DROP TABLE IF EXISTS orders")

cursor.execute("""
CREATE TABLE products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    price TEXT NOT NULL,
    short_description TEXT NOT NULL,
    full_description TEXT NOT NULL,
    features TEXT NOT NULL,
    warranty TEXT NOT NULL,
    image TEXT NOT NULL
)
""")

cursor.execute("""
CREATE TABLE contacts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    message TEXT NOT NULL
)
""")

cursor.execute("""
CREATE TABLE orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id INTEGER NOT NULL,
    customer_name TEXT NOT NULL,
    customer_phone TEXT NOT NULL,
    customer_email TEXT NOT NULL,
    address TEXT NOT NULL,
    quantity INTEGER NOT NULL,
    payment_method TEXT NOT NULL DEFAULT 'cod',
    notes TEXT,
    FOREIGN KEY (product_id) REFERENCES products(id)
)
""")

products = [
    (
        "Prolife Fiesta RO + UV + UF Water Purifier",
        "₹17,990.00",
        "7 stage advanced purification water purifier with smart LED indicator and high TDS membrane.",
        "The Prolife Fiesta RO + UV + UF Water Purifier is designed for efficient water purification with advanced multi-stage filtration. It is suitable for homes and small offices and provides reliable performance, safe drinking water, and modern design.",
        """NSF Certified Components
Highly efficient filtration
Smart LED Indicator
100% Copper Winding
Body materials are ABS Food Grade Plastic
7 Stage advanced purification
High TDS Membrane
Technology: RO + UV + UF + Copper Cartridge
Storage Capacity: 7 Litres Storage tank
Included Components: User manual, Installation kit, RO membrane
BIS Certified""",
        """1 Year Product Warranty
Service support available""",
        "prolife-fiesta.jpg"
    ),
    (
        "Prolife Fiesta RO + UV + UF Technical Model",
        "₹15,499.00",
        "RO + UV + UF + Copper Cartridge purifier with 7 litres storage tank and BIS certification.",
        "This technical model offers strong purification support with multiple filtration stages and is designed for customers who want advanced water purification technology and dependable usage.",
        """Technology: RO + UV + UF + COPPER CARTRIDGE
Purification stages: 7 Stages
Storage Capacity: 7 Litres Storage tank
Included Components: User manual, Installation kit, RO membrane
BIS Certified""",
        """Warranty based on model availability
Installation support available""",
        "prolife-fiesta-details.jpg"
    ),
    (
        "Aqua Innovica RO UV ME / RO UF ME",
        "₹8,999.00",
        "10 litres full automatic unit with long warranty and free service support.",
        "The Aqua Innovica model is a full automatic water purifier designed for convenient daily use. It offers strong storage capacity, long-term support, and dependable purification performance for families and offices.",
        """10 litres full automatic unit
2 years warranty motor
1 year warranty full unit
4 years free service""",
        """2 Years Warranty on Motor
1 Year Warranty on Full Unit
4 Years Free Service""",
        "aqua-innovica.jpg"
    ),
    (
        "AQUA D PURE 4 in 1 Copper RO Water Purifier",
        "₹5,000",
        "10-stage copper RO purifier with adjustable TDS control and high-capacity household support.",
        "This purifier combines advanced 10-stage filtration with copper-infusion technology to deliver cleaner, fresher-tasting water and added health benefits. Its high capacity and adjustable TDS control make it ideal for households seeking both convenience and long-term reliability.",
        """10-stage advanced filtration
Copper-infusion technology
Adjustable TDS control
High-capacity storage support
Fully automatic purification
Cleaner and fresher-tasting water
Suitable for household use""",
        """Service support available
Installation support available""",
        "aquadpure4in1.jpg"
    ),
    (
        "Aquaguard Sure Delight RO+UV 2X Water Purifier",
        "₹11,499",
        "Compact RO+UV purifier with 2-year filter life and energy-efficient operation.",
        "The Aquaguard Sure Delight RO+UV 2X Water Purifier offers reliable multi-stage purification that removes impurities like microplastics and pesticides while retaining essential minerals. Its compact design, 2-year filter life, and energy-efficient operation make it a practical, low-maintenance choice for families seeking safe, great-tasting drinking water.",
        """RO + UV multi-stage purification
Removes microplastics and pesticides
Retains essential minerals
Compact space-saving design
2-year filter life
Energy-efficient operation
Low-maintenance family purifier""",
        """2 Years Filter Life
Service support available""",
        "aquaguardsuredelight.jpg"
    ),
    (
        "Kent Grand RO Water Purifier",
        "₹11,999",
        "RO, UV and UF purifier with mineral retention and dependable household performance.",
        "The Kent Grand RO Water Purifier is a dependable choice for households needing clean and great-tasting water, offering multi-stage RO, UV, and UF purification that removes heavy metals, pesticides, and microbes. Reviewers appreciate its mineral retention and strong after-sales support, making it a practical long-term solution for safe drinking water.",
        """RO + UV + UF multi-stage purification
Removes heavy metals, pesticides and microbes
Mineral retention technology
Great-tasting drinking water
Reliable household performance
Strong after-sales support
Practical long-term water solution""",
        """After-sales support available
Installation support available""",
        "krent grand ro water.jpg"
    ),
    (
        "Aqua Fresh Smoke Audi 18 L Water Purifier",
        "₹4,000",
        "18 L high-capacity RO, UV, UF, TDS, alkaline and copper purifier for high-TDS water sources.",
        "The Aqua Fresh Smoke Audi 18 L water purifier offers comprehensive purification with RO, UV, UF, TDS, alkaline, and copper technologies, making it ideal for households seeking both purity and mineral enrichment in their drinking water. It is BIS-certified (IS 16240: 2023) and designed for high-TDS sources like borewell or municipal supply, providing reliability and large-capacity convenience for families.",
        """18 L storage capacity
RO + UV + UF purification
TDS control support
Alkaline and copper technologies
BIS-certified: IS 16240: 2023
Suitable for borewell and municipal supply
Designed for high-TDS water sources
Mineral-enriched drinking water""",
        """BIS Certified
Installation support available
Service support available""",
        "aqua fresh smoke audi.jpg"
    ),
    (
        "Aquaguard Sure Delight NXT RO+UV+UF Aquasaver",
        "₹10,999",
        "Compact RO+UV+UF Aquasaver purifier with multi-stage protection and reduced water wastage.",
        "The Aquaguard Sure Delight NXT RO+UV+UF Aquasaver delivers reliable multi-stage purification that eliminates up to 99.9999% of bacteria and 99.99% of viruses, making it a solid choice for households seeking consistently safe and great-tasting water. Its Aquasaver technology helps reduce water wastage, and users highlight the purifier's compact design and easy installation as added benefits.",
        """RO + UV + UF multi-stage purification
Aquasaver water-saving technology
Eliminates up to 99.9999% bacteria
Eliminates up to 99.99% viruses
Compact space-saving design
Easy installation
Safe and great-tasting drinking water""",
        """Installation support available
Service support available""",
        "aquagurd sure delight NXT.jpg"
    ),
    (
        "Aqua Copper Gravity Water Purifier",
        "₹6,999",
        "Affordable non-electric gravity purifier with copper filtration for everyday municipal water use.",
        "The Aqua Copper Gravity Water Purifier offers an affordable, non-electric way to get clean drinking water infused with the natural antimicrobial benefits of copper. It is ideal for households relying on municipal water or those wanting low-maintenance purification without electricity. Its simple design and health-oriented copper filtration make it a practical choice for everyday use.",
        """Non-electric gravity purification
Copper filtration support
Low-maintenance design
Ideal for municipal water
Affordable everyday use
Simple and practical household purifier
No electricity required""",
        """Low-maintenance purifier
Service support available""",
        "aqua copper gravity.jpg"
    )
]

cursor.executemany(
    """
    INSERT INTO products
    (name, price, short_description, full_description, features, warranty, image)
    VALUES (?, ?, ?, ?, ?, ?, ?)
    """,
    products
)

conn.commit()
conn.close()

print("Database created successfully.")
