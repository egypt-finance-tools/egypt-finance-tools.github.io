import re

print("Testing integration...")

with open('index.html', 'r', encoding='utf-8') as f:
    html = f.read()

assert 'id="iscore-dir-btn"' in html, "Missing #iscore-dir-btn in index.html"
assert 'id="iscore-modal"' in html, "Missing #iscore-modal in index.html"
assert 'js/iscore-directory.js' in html, "Missing js/iscore-directory.js script tag in index.html"
assert 'id="iscore-search"' in html, "Missing search input in iscore modal"
assert 'id="iscore-rows"' in html, "Missing tbody in iscore modal"
print("✓ index.html checks passed")

with open('js/translations.js', 'r', encoding='utf-8') as f:
    tr = f.read()

for k in ['iscoreDirBtn', 'iscoreDirTitle', 'iscoreExportCsv', 'iscoreHideHistorical', 'iscoreNotesOnly']:
    assert k in tr, f"Missing translation key {k} in translations.js"
print("✓ translations.js checks passed")

with open('sw.js', 'r', encoding='utf-8') as f:
    sw = f.read()

assert './js/iscore-directory.js' in sw, "Missing iscore-directory in sw.js PRE_CACHE"
print("✓ sw.js checks passed")

with open('js/app.js', 'r', encoding='utf-8') as f:
    app_js = f.read()

assert 'iscoreModal' in app_js, "Missing iscoreModal in app.js"
assert 'iscore-dir-btn' in app_js, "Missing iscore-dir-btn listener in app.js"
print("✓ app.js checks passed")

with open('js/iscore-directory.js', 'r', encoding='utf-8') as f:
    iscore_js = f.read()

assert 'window.IScoreDirectory =' in iscore_js, "Missing window.IScoreDirectory export"
assert 'records' in iscore_js, "Missing records in iscore-directory.js"
print("✓ iscore-directory.js checks passed")

with open('ux-modern.css', 'r', encoding='utf-8') as f:
    css = f.read()

assert '#iscore-modal' in css, "Missing #iscore-modal in ux-modern.css"
print("✓ ux-modern.css checks passed")

print("\nALL INTEGRATION TESTS PASSED!")
