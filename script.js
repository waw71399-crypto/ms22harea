let allProjects = [];
let currentProject = null;

async function loadProjects() {
    try {
        const response = await fetch('data/projects.json');
        allProjects = await response.json();
        displayFeaturedProjects();
        displayAllProjects();
    } catch (error) {
        console.error('Error loading projects:', error);
    }
}

function displayFeaturedProjects() {
    const container = document.getElementById('featured-projects');
    const featured = allProjects.slice(0, 3);
    
    container.innerHTML = featured.map(project => createProjectCard(project)).join('');
}

function displayAllProjects() {
    const container = document.getElementById('all-projects');
    container.innerHTML = allProjects.map(project => createProjectCard(project)).join('');
}

function createProjectCard(project) {
    return `
        <div class="project-card" onclick="showProjectDetail('${project.id}')">
            <img src="${project.cover}" alt="${project.title}" class="project-image" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27400%27 height=%27300%27%3E%3Crect width=%27400%27 height=%27300%27 fill=%27%23f0f0f0%27/%3E%3Ctext x=%2750%25%27 y=%2750%25%27 dominant-baseline=%27middle%27 text-anchor=%27middle%27 font-family=%27Arial%27 font-size=%2720%27 fill=%27%23666%27%3E${project.title}%3C/text%3E%3C/svg%3E'">
            <div class="project-content">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-student">👤 ${project.student}</p>
                ${project.grade ? `<span class="project-grade">📚 ${project.grade}</span>` : ''}
            </div>
        </div>
    `;
}

function showProjectDetail(projectId) {
    currentProject = allProjects.find(p => p.id === projectId);
    if (!currentProject) return;
    
    const container = document.getElementById('project-detail-content');
    
    const mediaHTML = [];
    
    if (currentProject.images && currentProject.images.length > 0) {
        mediaHTML.push('<h3 style="margin-top: 2rem; margin-bottom: 1rem;">صور المشروع</h3>');
        mediaHTML.push('<div class="media-grid">');
        currentProject.images.forEach(img => {
            mediaHTML.push(`
                <div class="media-item">
                    <img src="${img}" alt="${currentProject.title}">
                </div>
            `);
        });
        mediaHTML.push('</div>');
    }
    
    if (currentProject.videos && currentProject.videos.length > 0) {
        mediaHTML.push('<h3 style="margin-top: 2rem; margin-bottom: 1rem;">فيديوهات المشروع</h3>');
        mediaHTML.push('<div class="media-grid">');
        currentProject.videos.forEach(video => {
            mediaHTML.push(`
                <div class="media-item">
                    <video controls>
                        <source src="${video}" type="video/mp4">
                    </video>
                </div>
            `);
        });
        mediaHTML.push('</div>');
    }
    
    container.innerHTML = `
        <div class="detail-header">
            <h1 class="detail-title">${currentProject.title}</h1>
            <div class="detail-meta">
                <div class="meta-item">
                    <span class="meta-icon">👤</span>
                    <span>${currentProject.student}</span>
                </div>
                ${currentProject.grade ? `
                    <div class="meta-item">
                        <span class="meta-icon">📚</span>
                        <span>${currentProject.grade}</span>
                    </div>
                ` : ''}
                ${currentProject.contact ? `
                    <div class="meta-item">
                        <span class="meta-icon">📱</span>
                        <span>${currentProject.contact}</span>
                    </div>
                ` : ''}
            </div>
        </div>
        
        <img src="${currentProject.cover}" alt="${currentProject.title}" class="detail-image" onerror="this.style.display='none'">
        
        ${currentProject.description ? `
            <p class="detail-description">${currentProject.description}</p>
        ` : ''}
        
        ${mediaHTML.join('')}
    `;
    
    showPage('project-detail');
}

function showPage(pageName) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));
    
    const links = document.querySelectorAll('.nav-link');
    links.forEach(link => link.classList.remove('active'));
    
    document.getElementById(`${pageName}-page`).classList.add('active');
    
    const activeLink = document.querySelector(`[onclick="showPage('${pageName}')"]`);
    if (activeLink && activeLink.classList.contains('nav-link')) {
        activeLink.classList.add('active');
    }
    
    window.scrollTo(0, 0);
}

document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    alert('شكراً لمشاركتك! سيتم مراجعة مشروعك وإضافته قريباً.');
    e.target.reset();
});

window.addEventListener('load', loadProjects);
