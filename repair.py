import os, json, shutil
h = os.path.expanduser('~/Library/Application Support/Code/User/History')
for filename in ['about.html', 'academics.html', 'admission.html', 'admissions.html', 'alumni.html', 'announcements.html', 'campus-tour.html', 'career.html', 'contact.html', 'departments-comparison.html', 'documents.html', 'fra.html', 'index.html', 'international-relations.html', 'iqac-rankings.html', 'placements.html', 'projects.html']:
    best = None
    best_time = 0
    for r, d, files in os.walk(h):
        if 'entries.json' in files:
            p = os.path.join(r, 'entries.json')
            try:
                with open(p) as f: data = json.load(f)
            except: continue
            if data.get('resource','').endswith('/'+filename):
                for e in data.get('entries', []):
                    c = os.path.join(r, e.get('id', ''))
                    if os.path.exists(c) and os.path.getsize(c) > 1000 and e.get('timestamp', 0) > best_time:
                        best_time = e.get('timestamp', 0)
                        best = c
    if best:
        shutil.copy(best, filename)
        print('Restored', filename)