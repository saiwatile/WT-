html_to_inject = """
        <!-- Global Collaborations Section -->
        <section class="global-collab-section" data-aos="fade-up" id="international-relations">
            <style>
                .global-collab-section { padding: 5rem 0; background: var(--deep-navy); color: var(--white); overflow: hidden; position: relative; }
                .global-collab-section::before { content: ''; position: absolute; width: 400px; height: 400px; background: radial-gradient(circle, rgba(217,119,6,0.15) 0%, transparent 70%); top: -100px; right: -100px; border-radius: 50%; }
                .global-header { text-align: center; margin-bottom: 3.5rem; position: relative; z-index: 2; }
                .global-header h2 { font-size: 2.5rem; color: var(--white); margin-bottom: 1rem; font-family: 'Playfair Display', serif; }
                .global-header h2 span { color: var(--gold); }                .global-header h2 span { color: var(--gold); }                .global-header h2 span { col            
                .global-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 2rem; position: relative; z-index: 2; }
                
                .global-card { 
                    background: rgba(255,255,255,0.03); 
                    border: 1px solid rgba(255,255,255,0.08); 
                    border-radius: 16px; 
                    padding: 2.5rem 2rem; 
                    transition: all 0.3s ease; 
                    backdrop-filter: blur(10px);
                    -webkit-backdrop-filter: blur(10px);
                    display: flex;
                    flex-direction: column;
                }
                .global-card:hover { transform: translateY(-8px); border-color: var(--gold); background: rgba(255,255,255,0.06); box-shadow: 0 10px 30px rgba(0,0,0,0.3); }
                
                .global-icon-wrapper { display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.5rem; }
                .global-icon { font-size: 2.5rem; color: var(--gold); }
                .global-flags { display: flex; gap: 0.5rem; }
                .global-flags img { width: 30px; height: 20px; border-radius: 2px; object-fit: cover; opacity: 0.8; }
                
                .global-title { font-size: 1.3rem; margin-bottom: 1rem; color: var(--white); font-weight: 600; font-family: 'Playfair Display', serif; }
                .global-desc { color: rgba(255,255,255,0.6); font-size: 0.95rem; margin-bottom: 2rem; flex-grow: 1; line-height: 1.6; }
                
                .global-action { text-align: center; margin-top: 3.5rem; position: relative; z-index: 2; }
                .btn-global { display: inline-flex; align-items: center; gap: 0.75rem; background: transparent; border: 2px solid var(--gold); color: var(--gold); padding: 0.8rem 2rem; border-radius: 8px; font-weight: 600; text-decoration: none; transition: all 0.3s ease; }
                .btn-global:hover { background: var(--gold); color: var(--deep-navy); cursor: pointer; }
            </style>
            
            <div class="container">
                <div class="global-header" data-aos="fade-up">
                    <h2>Global <span>Collaborations</span></h2>
                    <p>Expanding our academic horizons beyond borders through strategic international partnerships, research exchanges, and global learning opportunities.</p>
                </div>
                
                <div class="global-grid">
                    <!-- Partner Universities -->
                    <article class="global-card" data-aos="fade-up" data-aos-delay="0">
                        <div class="global-icon-wrapper">
                            <i class="fa-solid fa-earth-americas global-icon"></i>
                            <div class="global-flags">
                                <img src="https://flagcdn.com/w40/us.png" alt="USA">
                                <img src="https://flagcdn.com/w40/gb.png" alt="UK">
                            </div>
                        </div>
                        <h3 class="global-title">Partner Universities</h3>
                        <p class="global-desc">Strategic tie-ups with leading technological institutes across the USA, UK, Germany, and Canada for collaborative curricula and dual-degree pathways.</p>
                    </article>

                    <!-- Student Exchange -->
                    <article class="global-card" data-aos="fade-up" data-aos-delay="100">
                        <div class="global-icon-wrapper">
                            <i class="fa-solid fa-plane-departure global-icon"></i>
                            <div class="global-flags">
                                <img src="https://flagcdn.com/w40/de.png" alt="Germany">
                                <img src="https://flagcdn.com/w40/ca.png" alt="Canada">
                            </div>
                        </div>
                        <h3 class="global-title">Student Exchange</h3>
                        <p class="global-desc">Semester-abroad programs allowing JCOET students to study at reputed international campuses, earning valid global credits and cultural exposure.</p>
                    </article>

                    <!-- International Faculty -->
                    <article class="global-card" data-aos="fade-up" data-aos-delay="200">
                        <div class="global-icon-wrapper">
                            <i class="fa-solid fa-chalkboard-user global-icon"></i>
                        </div>
                        <h3 class="global-title">International Faculty</h3>
                        <p class="global-desc">Regular guest lectures, webinars, and visiting professorships featuring distinguished academicians from foreign universities.</p>
                    </article>

                    <!-- MoUs Signed -->
                    <article class="global-card" data-aos="fade-up" data-aos-delay="300">
                        <div class="global-icon-wrapper">
                            <i class="fa-solid fa-file-signature global-icon"></i>
                        </div>
                        <h3 class="global-title">Global MoUs Signed</h3>
                        <p class="global-desc">Over 15+ Memorandums of Understanding (MoUs) executed for joint R&D projects, international internships, and technology transfers.</p>
                    </article>
                </div>
                
                <div class="global-action" data-aos="fade-up" data-aos-delay="400">
                    <a href="academics.html#international" class="btn-global">
                        Explore International Relations <i class="fa-solid fa-arrow-right"></i>
                    </a>
                </div>
            </div>
        </section>
"""

try:
    with open('index.html', 'r', encoding='utf-8') as f:
        content = f.read()

    target = '<section class="announcements-section"'
    
    if target in content and 'class="global-collab-section"' not in content:
        content = content.replace(target, html_to_inject + "\n        " + target, 1)
        
        with open('index.html', 'w', encoding='utf-8') as f:
            f.write(content)
        print("Successfully injected 'Global Collaborations' into index.html")
    else:
        print("Section already exists or target block not found.")

except Exception as e:
    print(f"Error: {e}")
