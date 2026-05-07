import re

try:
    with open('index.html', 'r', encoding='utf-8') as f:
        content = f.read()

    # Safely strip all data-aos attributes
    content = re.sub(r'\s*data-aos(-\w+)?="[^"]*"', '', content)
    
    with open('index.html', 'w', encoding='utf-8') as f:
        f.write(content)
        
    print("AOS attributes successfully removed without messing up the file. New size: " + str(len(content)))
except Exception as e:
    print("Error:", e)
