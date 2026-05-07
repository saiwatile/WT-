import os
import glob
import json
import shutil

history_dir = os.path.expanduser('~/Library/Application Support/Code/User/History')
files_to_restore = [ 'about.html', 'academics.html', 'admission.html', 'admissions.html', 'alumni.html', 'announcements.html', 'campus-tour.html', 'career.html', 'contact.html', 'departments-comparison.html', 'documents.html', 'fra.html', 'index.html', 'international-relations.html', 'iqac-rankings.html', 'placements.html', 'projects.html']

for filename in files_to_restore:
    best_candidate = None
    best_time = 0
    for root, dirs, files in os.walk(history_dir):
        if 'entries.json' in files:
            entry_json = os.path.join(root, 'entries.json')
            try:
                with open(entry_json, 'r') as f:
                    data = json.load(f)
            except:
                continue
            if data.get('resource', '').endswith('/' + filename):
                for entry in data.get('entries', []):
                    entry_path = os.path.join(root, entry.get('id', ''))
                    thistime = entry.get('timestamp', 0)
                    if os.path.exists(entry_path) and os.path.getsize(entry_path) > 1000:
                        if thistime > best_time:
                            best_time = thistime
                            best_candidate = entry_path
    if best_candidate:
        shutil.copy2˜™\İØØ[™Y]Kš[[˜[YJBˆš[
ˆ”‘TÕÔ‘QˆÙš[[˜[Y_Hœ›ÛHØ™\İØØ[™Y]_H
Ú^™NˆÛÜËœ]™Ù]Ú^™Jš[[˜[YJ_JH