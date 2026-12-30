import os, re, sys, json, subprocess

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
html = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()

used = set(re.findall(r'\bt\(\s*["\']([A-Za-z0-9_]+)["\']\s*[,)]', html))

dyn = {
    "cat_": ["structural", "electrical", "fire", "chemical", "machinery", "ppe", "workplace", "other"],
    "sev_": ["minor", "serious", "imminent"],
    "prio_": ["low", "medium", "high", "critical"],
    "ccat_": ["wage", "safety", "harass", "other"],
    "type_": ["construction", "factory", "warehouse", "other"],
    "role_": ["worker", "employer", "officer", "admin"],
}
for p, vals in dyn.items():
    for v in vals:
        used.add(p + v)

m = re.search(r'const I18N = (\{.*?\});\n\n/\* -+', html, re.S)
if not m:
    m = re.search(r'const I18N = (\{.*?\n\});', html, re.S)
if not m:
    print('I18N object not found in index.html')
    sys.exit(1)
js = 'const I18N = ' + m.group(1) + ';\nconsole.log(JSON.stringify({bn:Object.keys(I18N.bn),en:Object.keys(I18N.en)}));'
out = subprocess.run(['node', '-e', js], capture_output=True, text=True)
if out.returncode != 0:
    print('node eval failed:', out.stderr[:500])
    sys.exit(1)

d = json.loads(out.stdout)
bnk, enk = set(d['bn']), set(d['en'])
missing_bn = sorted(k for k in used if k not in bnk)
missing_en = sorted(k for k in used if k not in enk)
print('used:', len(used), '| bn keys:', len(bnk), '| en keys:', len(enk))
print('MISSING bn:', missing_bn or 'NONE')
print('MISSING en:', missing_en or 'NONE')
print('bn/en asymmetry:', sorted(bnk ^ enk) or 'NONE')
sys.exit(1 if (missing_bn or missing_en or (bnk ^ enk)) else 0)
