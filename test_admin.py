import sys
import traceback
from app import app

client = app.test_client()

try:
    with client.session_transaction() as sess:
        sess['admin_authenticated'] = True

    resp = client.get('/admin')
    print('Admin:', resp.status_code)
    if resp.status_code >= 400:
        print(resp.data.decode('utf-8'))

    resp2 = client.get('/admin/orders')
    print('Orders:', resp2.status_code)
    if resp2.status_code >= 400:
        print(resp2.data.decode('utf-8'))

except Exception:
    traceback.print_exc()
