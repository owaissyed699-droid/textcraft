import re
with open('c:/laragon/www/textcraft/instagram-fonts.html', 'r', encoding='utf-8') as f:
    content = f.read()

content = re.sub(r\"\? '([^']+)'\[\", r\"? Array.from('\1')[\", content)
content = content.replace(\"t.split('')\", \"Array.from(t)\")
content = content.replace(\"[...t]\", \"Array.from(t)\")

with open('c:/laragon/www/textcraft/instagram-fonts.html', 'w', encoding='utf-8') as f:
    f.write(content)
print('Fixed successfully!')
