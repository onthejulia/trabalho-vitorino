document.addEventListener('DOMContentLoaded', () => {
    // Check Authentication
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (!isLoggedIn) {
        showLogin();
    } else {
        initApp();
    }

    // Login Form Handler
    document.getElementById('login-form').addEventListener('submit', (e) => {
        e.preventDefault();
        localStorage.setItem('isLoggedIn', 'true');
        initApp();
    });
});

function showLogin() {
    document.getElementById('login-screen').style.display = 'flex';
    document.getElementById('app').style.display = 'none';
    window.location.hash = ''; // Clear hash on login screen
}

function initApp() {
    document.getElementById('login-screen').style.display = 'none';
    document.getElementById('app').style.display = 'flex';

    // Navigation setup
    setupNavigation();
    
    // Initial routing based on hash or default to dashboard
    handleRoute();
}

function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-links a');
    
    // Listen for hash changes
    window.addEventListener('hashchange', handleRoute);

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // Let the anchor href="#id" handle the hash change, which triggers handleRoute
        });
    });
}

function handleRoute() {
    let hash = window.location.hash.substring(1) || 'dashboard';
    
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });

    // Update active nav link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === hash) {
            link.classList.add('active');
        }
    });

    // Show target page
    const targetPage = document.getElementById(hash);
    if (targetPage) {
        targetPage.classList.add('active');
        loadPageData(hash);
    } else {
        // Fallback to dashboard
        document.getElementById('dashboard').classList.add('active');
        loadPageData('dashboard');
    }
}

// Load data based on current page
async function loadPageData(page) {
    switch (page) {
        case 'dashboard':
            loadDashboard();
            break;
        case 'users':
            loadUsers();
            break;
        case 'projects':
            loadProjects();
            break;
        case 'reports':
            loadReports();
            break;
        case 'settings':
            loadSettings();
            break;
    }
}

async function loadDashboard() {
    const [users, projects, reports] = await Promise.all([
        api.getUsers(),
        api.getProjects(),
        api.getReports()
    ]);

    document.getElementById('dash-users-count').textContent = users.length;
    document.getElementById('dash-projects-count').textContent = projects.length;
    document.getElementById('dash-reports-count').textContent = reports.length;
}

async function loadUsers() {
    const users = await api.getUsers();
    const tbody = document.getElementById('users-table-body');
    
    if (users.length === 0) {
        tbody.innerHTML = '<tr><td colspan="3">No users found</td></tr>';
        return;
    }

    tbody.innerHTML = users.map(user => `
        <tr>
            <td>#${user.id}</td>
            <td>${user.name}</td>
            <td><span style="background: rgba(59, 130, 246, 0.2); padding: 4px 8px; border-radius: 4px; font-size: 0.8rem; color: #60a5fa">${user.role}</span></td>
        </tr>
    `).join('');
}

async function loadProjects() {
    const projects = await api.getProjects();
    const grid = document.getElementById('projects-grid');
    
    if (projects.length === 0) {
        grid.innerHTML = '<p>No projects found</p>';
        return;
    }

    grid.innerHTML = projects.map(project => `
        <div class="card glass">
            <h3>${project.name}</h3>
            <p>ID: ${project.id}</p>
            <p style="margin-top: 10px; color: ${project.status === 'In Progress' ? '#60a5fa' : '#a855f7'}">${project.status}</p>
        </div>
    `).join('');
}

async function loadReports() {
    const reports = await api.getReports();
    const list = document.getElementById('reports-list');
    
    if (reports.length === 0) {
        list.innerHTML = '<li>No reports found</li>';
        return;
    }

    list.innerHTML = reports.map(report => `
        <li style="margin-bottom: 10px; padding: 10px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between;">
            <span>${report.title}</span>
            <a href="${report.url}" style="color: var(--accent); text-decoration: none;">View &rarr;</a>
        </li>
    `).join('');
}

async function loadSettings() {
    const status = await api.getStatus();
    
    if (status) {
        document.getElementById('setting-status').textContent = status.status;
        document.getElementById('setting-status').style.color = status.status === 'Online' ? '#4ade80' : 'inherit';
        
        // Dynamically injected environment variables
        document.getElementById('setting-appname').textContent = status.appName || 'N/A';
        document.getElementById('setting-env').textContent = status.environment || 'N/A';
        document.getElementById('setting-version').textContent = status.version || 'N/A';
        document.getElementById('setting-apiurl').textContent = status.apiUrl || 'N/A';
        
        document.getElementById('setting-uptime').textContent = Math.floor(status.uptime) + ' seconds';
    } else {
        document.getElementById('setting-status').textContent = 'Error loading status';
    }
}
