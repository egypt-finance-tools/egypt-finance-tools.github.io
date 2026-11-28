import sys

with open('index.html', 'r', encoding='utf-8') as f:
    html_content = f.read()

assert 'ux-tenor-chips-wrapper' in html_content, "Missing tenor wrapper in index.html"
part = html_content.split('id="ux-tenor-chips-wrapper"')[1].split('>')[0]
assert 'dir="ltr"' not in part, "dir=ltr is still present on tenor chips wrapper!"
print("1. index.html tenor wrapper verified: dir=ltr removed successfully.")

with open('ux-modern.css', 'r', encoding='utf-8') as f:
    css_content = f.read()

assert 'display: grid !important;' in css_content, "Missing display: grid !important in CSS"
assert 'grid-template-columns: repeat(5, 1fr) !important;' in css_content, "Missing 5-col grid in CSS"
assert 'height: 3.65rem;' in css_content, "Missing fixed height in CSS"
print("2. ux-modern.css tenor container verified: 5-column grid locked with 3.65rem fixed height.")

with open('js/ux-features.js', 'r', encoding='utf-8') as f:
    js_content = f.read()

assert "container.style.display = 'flex'" not in js_content, "Found container.style.display = 'flex' in ux-features.js!"
print("3. js/ux-features.js verified: no longer overrides grid with flex.")

with open('js/translations.js', 'r', encoding='utf-8') as f:
    trans_content = f.read()

for t in [12, 24, 36, 48, 60, 72, 84, 96, 108, 120]:
    assert f'tenor{t}: "{t}m"' in trans_content, f"Missing English tenor{t}"
    assert f'tenor{t}: "{t}ش"' in trans_content, f"Missing Arabic tenor{t}"

print("4. js/translations.js verified: all tenor keys present in EN and AR.")
print("\nALL VERIFICATIONS PASSED!")
