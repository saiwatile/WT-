const jcoetSearchIndex = [
    {
        title: "Fee Structure",
        keywords: ["fee", "fees", "cost", "tuition", "payment", "hostel fee"],
        url: "admissions.html#fees",
        category: "Admissions",
        description: "View detailed fee structure for B.Tech programs and hostels."
    },
    {
        title: "Admission Process",
        keywords: ["admission", "apply", "enroll", "cap rounds", "eligibility", "cutoff"],
        url: "admissions.html#process",
        category: "Admissions",
        description: "Check eligibility criteria and admission steps via DTE CAP."
    },
    {
        title: "Computer Engineering",
        keywords: ["computer", "cse", "cs", "software", "coding", "department"],
        url: "academics.html#departments",
        category: "Departments",
        description: "Department of Computer Engineering - Syllabus and faculty."
    },
    {
        title: "Information Technology",
        keywords: ["it", "information technology", "software", "department"],
        url: "academics.html#departments",
        category: "Departments",
        description: "Department of Information Technology."
    },
    {
        title: "Placement Cell & Records",
        keywords: ["placement", "jobs", "recruiters", "salary", "package", "tpo", "career"],
        url: "placements.html",
        category: "Placements",
        description: "View our record-breaking placements, top recruiters, and stats."
    },
    {
        title: "Syllabus Downloads",
        keywords: ["syllabus", "curriculum", "subjects", "download", "pdf"],
        url: "academics.html#syllabus",
        category: "Academics",
        description: "Download branch-wise curriculum and syllabus PDFs."
    },
    {
        title: "Scholarships",
        keywords: ["scholarship", "ebc", "freeship", "tfws", "financial aid", "minority"],
        url: "admissions.html#scholarships",
        category: "Admissions",
        description: "Government and institute-level scholarship schemes."
    },
    {
        title: "Hostel Facilities",
        keywords: ["hostel", "accommodation", "mess", "living", "rooms", "boys hostel", "girls hostel"],
        url: "about.html#infrastructure",
        category: "Campus Life",
        description: "Details regarding boys and girls hostels on campus."
    },
    {
        title: "Academic Calendar",
        keywords: ["calendar", "schedule", "holidays", "exams", "dates"],
        url: "academics.html#calendar",
        category: "Academics",
        description: "Important academic dates, mid-terms, and holidays for 2025-26."
    },
    {
        title: "Contact & Location",
        keywords: ["contact", "address", "phone", "email", "map", "location", "reach"],
        url: "contact.html",
        category: "General",
        description: "Get in touch with us. View campus location and contact details."
    },
    {
        title: "IQAC & NAAC Grade",
        keywords: ["iqac", "naac", "grade", "accreditation", "ranking", "aqar"],
        url: "iqac-rankings.html",
        category: "Quality",
        description: "Internal Quality Assurance Cell and NAAC A+ Grade details."
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('navbar-search-input');
    const searchResults = document.getElementById('navbar-search-results');
    const searchForm = document.getElementById('navbar-search-form');

    if (!searchInput || !searchResults || !searchForm) return;

    // Toggle Mobile Search
    const mobileSearchBtn = document.getElementById('mobile-search-btn');
    const searchContainer = document.querySelector('.nav-search-container');
    
    if (mobileSearchBtn && searchContainer) {
        mobileSearchBtn.addEventListener('click', (e) => {
            e.preventDefault();
            searchContainer.classList.toggle('active');
            if (searchContainer.classList.contains('active')) {
                searchInput.focus();
            }
        });
    }

    function performSearch(query) {
        query = query.toLowerCase().trim();
        if (query.length < 2) {
            searchResults.style.display = 'none';
            return [];
        }

        const exactMatches = [];
        const partialMatches = [];

        jcoetSearchIndex.forEach(item => {
            let isExact = false;
            let isPartial = false;
            
            // Check title
            if (item.title.toLowerCase().includes(query)) {
                if (item.title.toLowerCase().startsWith(query)) isExact = true;
                else isPartial = true;
            }

            // Check keywords
            for (let kw of item.keywords) {
                if (kw.includes(query)) {
                    if (kw === query || kw.startsWith(query)) isExact = true;
                    else isPartial = true;
                }
            }

            if (isExact) exactMatches.push(item);
            else if (isPartial && exactMatches.length + partialMatches.length < 6) {
                partialMatches.push(item);
            }
        });

        // Deduplicate and combine (max 6 results)
        const combined = [...new Set([...exactMatches, ...partialMatches])].slice(0, 6);
        return combined;
    }

    function renderResults(results, query) {
        searchResults.innerHTML = '';
        
        if (results.length === 0) {
            searchResults.innerHTML = `
                <div class="search-no-results">
                    No results found for "<strong>${query}</strong>"
                </div>`;
            searchResults.style.display = 'block';
            return;
        }

        results.forEach(result => {
            const a = document.createElement('a');
            a.className = 'search-result-item';
            a.href = result.url;
            
            // Highlight matching text in title
            const regex = new RegExp(`(${query})`, "gi");
            const highlightedTitle = result.title.replace(regex, "<mark>$1</mark>");
            
            a.innerHTML = `
                <div class="sr-category">${result.category}</div>
                <div class="sr-title">${highlightedTitle}</div>
                <div class="sr-desc">${result.description}</div>
            `;
            
            searchResults.appendChild(a);
        });

        searchResults.style.display = 'block';
    }

    // Input events
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value;
        if (query.length < 2) {
            searchResults.style.display = 'none';
        } else {
            const results = performSearch(query);
            renderResults(results, query);
        }
    });

    // Form submit
    searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const query = searchInput.value;
        const results = performSearch(query);
        
        if (results.length > 0) {
            window.location.href = results[0].url; // Go to best match
        }
    });

    // Close dropdown on click outside
    document.addEventListener('click', (e) => {
        if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
            searchResults.style.display = 'none';
            if (window.innerWidth <= 992 && searchContainer && searchContainer.classList.contains('active') && !mobileSearchBtn.contains(e.target)) {
                searchContainer.classList.remove('active');
            }
        }
    });
});
