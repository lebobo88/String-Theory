"""Renders store/feature-graphic.html (headless Chrome, 1024x500) to store/feature-graphic.png: RGB, no alpha, as Google Play requires.
Run: python3 tools/feature-graphic.py"""
import os, subprocess, sys, time, io
from playwright.sync_api import sync_playwright
from PIL import Image
root = os.path.abspath(os.path.join(os.path.dirname(__file__), '..')); port = int(os.environ.get('STORE_PORT', '8873'))
srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(port), '--bind', '127.0.0.1'], cwd=root, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
try:
    with sync_playwright() as pw:
        b = pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        pg = b.new_page(viewport={'width': 1024, 'height': 500}); pg.goto(f'http://127.0.0.1:{port}/store/feature-graphic.html'); pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(800)
        im = Image.open(io.BytesIO(pg.screenshot(clip={'x': 0, 'y': 0, 'width': 1024, 'height': 500}))).convert('RGB')
        assert im.size == (1024, 500); im.save(os.path.join(root, 'store', 'feature-graphic.png'), optimize=True); print('store/feature-graphic.png', im.size, im.mode)
finally: srv.terminate()
