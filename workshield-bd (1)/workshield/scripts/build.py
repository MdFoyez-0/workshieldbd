import os, shutil, subprocess, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
parts_dir = os.path.join(ROOT, 'parts')
order = [
    'a_head.html',
    'b_core.js.html',
    'c_data.js.html',
    'd_shell.js.html',
    'e_worker.js.html',
    'f_employer.js.html',
    'g_admin.js.html',
]

out_html = ''.join(open(os.path.join(parts_dir, f), encoding='utf-8').read() for f in order)
with open(os.path.join(ROOT, 'index.html'), 'w', encoding='utf-8') as f:
    f.write(out_html)
print('Built index.html from parts/')

docs_dir = os.path.join(ROOT, 'docs')
os.makedirs(docs_dir, exist_ok=True)
shutil.copyfile(os.path.join(ROOT, 'docs.html'), os.path.join(docs_dir, 'index.html'))
print('Copied docs.html -> docs/index.html')

for cmd in ([sys.executable, os.path.join(ROOT, 'scripts', 'audit_i18n.py')],
            ['node', os.path.join(ROOT, 'scripts', 'test_core.mjs')]):
    print('Running:', ' '.join(cmd))
    res = subprocess.run(cmd)
    if res.returncode != 0:
        sys.exit(res.returncode)
