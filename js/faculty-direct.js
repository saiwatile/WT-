/**
 * Direct Faculty Rendering System
 * Simplified version that renders faculty immediately
 */

(function() {
    'use strict';
    
    console.log('🟢 Faculty Direct: Script loaded');
    
    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initFaculty);
    } else {
        initFaculty();
    }
    
    function initFaculty() {
        console.log('🟢 Faculty Direct: DOM ready, initializing...');
        
        const facultyGrid = document.getElementById('faculty-grid');
        const searchInput = document.getElementById('faculty-search');
        const departmentFilter = document.getElementById('department-filter');
        const noMessageEl = document.getElementById('no-faculty-message');
        
        if (!facultyGrid) {
            console.log('🔴 Faculty Direct: faculty-grid not found, skipping');
            return;
        }
        
        console.log('🟢 Faculty Direct: faculty-grid found, loading data...');
        
        let allFaculty = [];
        let filteredFaculty = [];
        
        // Load faculty data
        fetch('data/faculty.json')
            .then(response => {
                console.log('🟢 Faculty Direct: Fetch response:', response.status);
                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}`);
                }
                return response.json();
            })
            .then(data => {
                console.log('🟢 Faculty Direct: JSON parsed');
                console.log('🟢 Faculty Direct: Data structure:', Object.keys(data));
                
                allFaculty = data.faculty || [];
                filteredFaculty = [...allFaculty];
                
                console.log(`🟢 Faculty Direct: Loaded ${allFaculty.length} faculty members`);
                
                if (allFaculty.length > 0) {
                    console.log('🟢 Faculty Direct: Sample faculty:', allFaculty[0]);
                }
                
                // Initial render
                renderFaculty();
                
                // Setup event listeners
                if (searchInput) {
                    searchInput.addEventListener('input', debounce(applyFilters, 300));
                }
                
                if (departmentFilter) {
                    departmentFilter.addEventListener('change', applyFilters);
                }
                
                console.log('✅ Faculty Direct: Initialization complete');
            })
            .catch(error => {
                console.error('🔴 Faculty Direct: Error loading data:', error);
                facultyGrid.innerHTML = `
                    <div style="grid-column: 1 / -1; text-align: center; padding: 40px;">
                        <p style="color: red; font-size: 18px;">❌ Error loading faculty data</p>
                        <p style="color: #666;">${error.message}</p>
                    </div>
                `;
            });
        
        function applyFilters() {
            const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
            const selectedDept = departmentFilter ? departmentFilter.value : '';
            
            console.log('🟢 Faculty Direct: Applying filters:', { searchTerm, selectedDept });
            
            filteredFaculty = allFaculty.filter(faculty => {
                const matchesSearch = !searchTerm || 
                    faculty.name.toLowerCase().includes(searchTerm) ||
                    (faculty.qualification && faculty.qualification.toLowerCase().includes(searchTerm)) ||
                    (faculty.specialization && faculty.specialization.toLowerCase().includes(searchTerm)) ||
                    (faculty.designation && faculty.designation.toLowerCase().includes(searchTerm));
                
                const matchesDept = !selectedDept || 
                    selectedDept === '' || 
                    selectedDept.toLowerCase() === 'all' ||
                    faculty.department === selectedDept;
                
                return matchesSearch && matchesDept;
            });
            
            console.log(`🟢 Faculty Direct: Filtered to ${filteredFaculty.length} faculty`);
            renderFaculty();
        }
        
        function renderFaculty() {
            console.log(`🟢 Faculty Direct: Rendering ${filteredFaculty.length} faculty cards...`);
            
            if (filteredFaculty.length === 0) {
                facultyGrid.innerHTML = `
                    <div style="grid-column: 1 / -1; text-align: center; padding: 40px;">
                        <i class="fa-solid fa-search" style="font-size: 48px; color: #ccc; margin-bottom: 16px;"></i>
                        <h3 style="color: #666;">No faculty members found</h3>
                        <p style="color: #999;">Try adjusting your search or filter criteria</p>
                    </div>
                `;
                return;
            }
            
            facultyGrid.innerHTML = filteredFaculty.map(faculty => createFacultyCard(faculty)).join('');
            console.log('✅ Faculty Direct: Rendering complete');
        }
        
        function createFacultyCard(faculty) {
            return `
                <div class="faculty-card" style="background: white; border-radius: 12px; padding: 24px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); transition: transform 0.3s, box-shadow 0.3s;">
                    <div style="text-align: center; margin-bottom: 16px;">
                        ${faculty.image ? 
                            `<img src="${faculty.image}" 
                                 alt="${faculty.name}" 
                                 style="width: 120px; height: 120px; border-radius: 50%; object-fit: cover; border: 4px solid #0f766e;"
                                 onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                             <div style="display: none; width: 120px; height: 120px; border-radius: 50%; background: linear-gradient(135deg, #0f766e, #115e59); align-items: center; justify-content: center; margin: 0 auto;">
                                 <i class="fa-solid fa-user-tie" style="font-size: 48px; color: white;"></i>
                             </div>` 
                            : 
                            `<div style="width: 120px; height: 120px; border-radius: 50%; background: linear-gradient(135deg, #0f766e, #115e59); display: flex; align-items: center; justify-content: center; margin: 0 auto;">
                                 <i class="fa-solid fa-user-tie" style="font-size: 48px; color: white;"></i>
                             </div>`
                        }
                    </div>
                    <div style="text-align: center;">
                        <h3 style="margin: 0 0 8px 0; color: #0f766e; font-size: 18px;">${faculty.name}</h3>
                        <p style="margin: 0 0 4px 0; color: #666; font-size: 14px; font-weight: 600;">${faculty.designation}</p>
                        <p style="margin: 0 0 12px 0; color: #999; font-size: 13px;">
                            <i class="fa-solid fa-building" style="margin-right: 4px;"></i>
                            ${faculty.department}
                        </p>
                    </div>
                    <div style="border-top: 1px solid #e5e7eb; padding-top: 12px; margin-top: 12px;">
                        <p style="margin: 0 0 8px 0; font-size: 13px; color: #666;">
                            <strong>Qualification:</strong> ${faculty.qualification || 'N/A'}
                        </p>
                        <p style="margin: 0 0 8px 0; font-size: 13px; color: #666;">
                            <strong>Experience:</strong> ${faculty.experience || 'N/A'}
                        </p>
                        <p style="margin: 0 0 8px 0; font-size: 13px; color: #666;">
                            <strong>Specialization:</strong> ${faculty.specialization || 'N/A'}
                        </p>
                        ${faculty.email && faculty.email !== 'N/A' ? 
                            `<p style="margin: 8px 0 0 0;">
                                <a href="mailto:${faculty.email}" style="color: #0f766e; text-decoration: none; font-size: 13px; display: inline-flex; align-items: center; gap: 4px;">
                                    <i class="fa-solid fa-envelope"></i>
                                    <span>Email</span>
                                </a>
                             </p>` 
                            : ''
                        }
                    </div>
                </div>
            `;
        }
        
        function debounce(func, wait) {
            let timeout;
            return function(...args) {
                clearTimeout(timeout);
                timeout = setTimeout(() => func.apply(this, args), wait);
            };
        }
    }
})();
