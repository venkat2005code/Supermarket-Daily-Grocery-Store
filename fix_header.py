import os
import glob
import re

html_files = glob.glob('*.html')

for file in html_files:
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # 1. Move Sign In in .header-actions
    # Pattern: 
    # <div class="header-actions">
    #     <a href="login.html" class="btn btn-primary desktop-only" ...>Sign In</a>
    #     <button id="dirToggle" ...>LTR</button>
    #     <button id="themeToggle" ...><i class="fa-solid fa-moon"></i></button>
    #     <button class="hamburger" ...>...</button>
    
    # Try regex for desktop
    pattern_desktop = r'(<div class="header-actions">\s*)(<a href="login\.html" class="btn btn-primary desktop-only"[\s\S]*?>Sign In</a>\s*)(<button id="dirToggle"[\s\S]*?</button>\s*<button id="themeToggle"[\s\S]*?</button>\s*)'
    content = re.sub(pattern_desktop, r'\1\3\2', content)

    # 2. Move Sign In in .header-actions-mobile
    pattern_mobile = r'(<div class="header-actions-mobile">\s*)(<a href="login\.html" class="btn btn-primary">Sign In</a>\s*)(<button class="btn-toggle dir-toggle"[\s\S]*?</button>\s*)'
    content = re.sub(pattern_mobile, r'\1\3\2', content)

    with open(file, 'w', encoding='utf-8') as f:
        f.write(content)

print("Done")
