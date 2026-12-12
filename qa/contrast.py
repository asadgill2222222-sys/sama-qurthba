"""Check the foreground and background combinations used in the site."""
from pathlib import Path
import re

root = Path(__file__).resolve().parents[1]
stylesheet = (root / 'site.css').read_text()
palette = re.search(r':root\s*\{([^}]+)', stylesheet)[1]
tokens = dict(re.findall(r'--([a-z-]+):\s*(#[0-9a-fA-F]{6})', palette))


def lum(color):
    rgb = [int(color[i:i+2], 16) / 255 for i in (1, 3, 5)]
    linear = [v/12.92 if v <= .04045 else ((v+.055)/1.055)**2.4 for v in rgb]
    return sum(w*v for w, v in zip([.2126, .7152, .0722], linear))


reports = root / 'qa' / 'reports'
reports.mkdir(parents=True, exist_ok=True)
rows = ['# Palette contrast', '', '| Foreground | Background | Contrast |', '|---|---|---:|']
failed = False
pairs = [
    ('ink', 'porcelain'), ('ink', 'stone'), ('bronze', 'porcelain'), ('bronze', 'stone'),
    ('porcelain', 'ink'), ('porcelain', 'bronze'), ('light-brass', 'ink'), ('ink', 'rule'),
    ('brass', 'porcelain'), ('brass', 'stone'), ('brass', 'ink'),
]
for fg, bg in pairs:
    low, high = sorted((lum(tokens[fg]), lum(tokens[bg])))
    ratio = (high + .05) / (low + .05)
    # Brass is used only for non-text details such as focus outlines.
    minimum = 3 if fg == 'brass' else 4.5
    print(f'{fg} on {bg} {ratio:.2f}∶1')
    rows.append(f'| {fg} {tokens[fg]} | {bg} {tokens[bg]} | {ratio:.2f}∶1 |')
    failed |= ratio < minimum
(reports / 'contrast.md').write_text('\n'.join(rows) + '\n')
raise SystemExit(int(failed))
