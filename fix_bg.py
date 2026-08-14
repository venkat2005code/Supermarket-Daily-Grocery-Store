import glob
import re

html_files = glob.glob('*.html')

for file in html_files:
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Replace center/cover with center/100% 100% no-repeat
    content = re.sub(r'center/cover', r'center / 100% 100% no-repeat', content)
    
    with open(file, 'w', encoding='utf-8') as f:
        f.write(content)

print("Done")
