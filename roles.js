// Global state for current role
let currentRole = localStorage.getItem('vij_role') || 'job_seeker';

// Role configurations (defining what they can see in the nav)
const roleConfig = {
    guest: {
        navItems: ['nav-home', 'nav-jobs', 'nav-companies'],
        hideItems: ['nav-network', 'nav-messages', 'nav-dashboard', 'nav-wallet', 'nav-admin']
    },
    student: {
        navItems: ['nav-home', 'nav-network', 'nav-jobs', 'nav-companies', 'nav-messages', 'nav-dashboard'],
        hideItems: ['nav-admin', 'nav-recruiter']
    },
    job_seeker: {
        navItems: ['nav-home', 'nav-network', 'nav-jobs', 'nav-companies', 'nav-messages', 'nav-dashboard'],
        hideItems: ['nav-admin', 'nav-recruiter']
    },
    recruiter: {
        navItems: ['nav-home', 'nav-network', 'nav-jobs', 'nav-companies', 'nav-messages', 'nav-dashboard', 'nav-recruiter'],
        hideItems: ['nav-admin']
    },
    admin: {
        navItems: ['nav-home', 'nav-network', 'nav-jobs', 'nav-companies', 'nav-messages', 'nav-dashboard', 'nav-admin'],
        hideItems: ['nav-recruiter']
    }
};

function applyRole(role) {
    currentRole = role;
    localStorage.setItem('vij_role', role);
    
    // Update Role Simulator dropdown UI if it exists
    const simulatorSelect = document.getElementById('roleSimulator');
    if (simulatorSelect) {
        simulatorSelect.value = role;
    }

    const config = roleConfig[role] || roleConfig['job_seeker'];

    // Universal Nav toggling
    document.querySelectorAll('.nav-links li').forEach(li => {
        const id = li.getAttribute('id');
        if (!id) return;
        
        if (config.hideItems.includes(id)) {
            li.style.display = 'none';
        } else if (config.navItems.includes(id)) {
            li.style.display = 'flex';
        }
    });

    // Fire custom event for dashboard to catch and re-render widgets
    window.dispatchEvent(new CustomEvent('roleChanged', { detail: { role: currentRole } }));
}

document.addEventListener('DOMContentLoaded', () => {
    // Inject the Role Simulator into the Universal Nav
    const navProfile = document.querySelector('.nav-profile');
    if (navProfile) {
        const simulatorHTML = `
            <select id="roleSimulator" class="dash-select" style="margin-right: 16px; background:var(--bg-main); border-color:var(--border-color); color:var(--text-primary); cursor:pointer;">
                <option value="guest">Guest Visitor</option>
                <option value="student">Student</option>
                <option value="job_seeker">Job Seeker</option>
                <option value="recruiter">Recruiter</option>
                <option value="admin">Admin</option>
            </select>
        `;
        navProfile.insertAdjacentHTML('afterbegin', simulatorHTML);
        
        document.getElementById('roleSimulator').addEventListener('change', (e) => {
            applyRole(e.target.value);
        });
    }

    // Assign IDs to existing nav links to control them easily
    const navLinks = document.querySelectorAll('.nav-links li');
    if(navLinks.length >= 5) {
        navLinks[0].setAttribute('id', 'nav-home');
        navLinks[1].setAttribute('id', 'nav-network');
        navLinks[2].setAttribute('id', 'nav-jobs');
        navLinks[3].setAttribute('id', 'nav-messages');
        navLinks[4].setAttribute('id', 'nav-dashboard');
        
        // Add Recruiter and Admin mock links (hidden by default)
        const ul = document.querySelector('.nav-links');
        ul.insertAdjacentHTML('beforeend', '<li id="nav-companies" style="display:none;"><a href="#"><i class="fa-solid fa-building"></i> Companies</a></li>');
        ul.insertAdjacentHTML('beforeend', '<li id="nav-recruiter" style="display:none;"><a href="#" style="color:var(--color-vij-indigo);"><i class="fa-solid fa-users-viewfinder"></i> Hiring Tools</a></li>');
        ul.insertAdjacentHTML('beforeend', '<li id="nav-admin" style="display:none;"><a href="#" style="color:var(--color-error);"><i class="fa-solid fa-shield-halved"></i> Admin Panel</a></li>');
    }

    // Apply the role immediately
    setTimeout(() => { applyRole(currentRole); }, 50);
});
