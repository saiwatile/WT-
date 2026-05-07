import os, glob, re

files = glob.glob("*.html")

for f in files:
    with open(f, 'r', encoding='utf-8') as file:
        content = file.read()
    
    # Replace header block
    content = re.sub(r'<header[^>]*>.*?</header>', '<header id="header-placeholder" class="site-header"></header>', c    content = re.sub(r'<header[^>]*>.*?</header>', '<header id="header-placeholder" class="site-header"></header>', c    content = re.sub(r'<header[^>]*>.*?</header>', '<header id="header-placeholder" class="site-header"></header>', c    content = re.sub(r'<header[^>]*>.*?</header>', '<header id="header-placeholder" class="site-header"></header>', c    content = re.sub(r'<header[^>]*>.*?</header>', '<header id="header-placeholder" class="site-header"></header>', c    content = re.sub(r'<header[^>]*>.*?</header>', '<header id="header-placeholder" class="site-header"></header>', c    content = re.sub(r'<header[^>]*>.*?</header>', '<header id="header-placeholder" class="site-header"></header>',
