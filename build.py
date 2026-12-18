import os
import re

SRC_DIR = 'src'
OUT_HTML = 'index.html'
SW_FILE = 'sw.js'

JS_MODULES = [
    'i18n.js',
    'synth.js',
    'theory.js',
    'guitar.js',
    'app.js',
]

def read_file(path):
    with open(path, 'r', encoding='utf-8') as f:
        return f.read()

def build():
    template = read_file(os.path.join(SRC_DIR, 'template.html'))
    css = read_file(os.path.join(SRC_DIR, 'style.css'))

    js_parts = []
    for mod in JS_MODULES:
        mod_path = os.path.join(SRC_DIR, mod)
        content = read_file(mod_path)
        js_parts.append(f'// === MODULE: {mod} ===\n{content}')

    combined_js = '\n\n'.join(js_parts)

    final_html = template.replace('/* {{CSS_INJECT}} */', css)
    final_html = final_html.replace('// {{JS_INJECT}}', combined_js)

    with open(OUT_HTML, 'w', encoding='utf-8') as f:
        f.write(final_html)

    print(f'[OK] Сборка завершена: {OUT_HTML} ({len(final_html)} байт)')

    # Автоматически обновляем версию кэша в sw.js
    if os.path.exists(SW_FILE):
        sw_code = read_file(SW_FILE)
        match = re.search(r"chord-parser-v(\d+)", sw_code)
        if match:
            old_ver = int(match.group(1))
            new_ver = old_ver + 1
            sw_code = sw_code.replace(f'chord-parser-v{old_ver}', f'chord-parser-v{new_ver}')
            with open(SW_FILE, 'w', encoding='utf-8') as f:
                f.write(sw_code)
            print(f'[OK] Обновлена версия кэша в {SW_FILE}: v{old_ver} -> v{new_ver}')

if __name__ == '__main__':
    build()
