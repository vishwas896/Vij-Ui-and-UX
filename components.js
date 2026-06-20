const universalNav = `
    <nav class="universal-nav">
        <div class="nav-container">
            <div class="logo">
                <a href="feed.html"><h1>VIJ</h1></a>
            </div>
            <div class="search-bar">
                <i class="fa-solid fa-search"></i>
                <input type="text" placeholder="Search for jobs, people, or companies...">
            </div>
            <ul class="nav-links">
                <li><a href="feed.html"><i class="fa-solid fa-house"></i> <span>Home</span></a></li>
                <li><a href="network.html"><i class="fa-solid fa-user-group"></i> <span>Network</span></a></li>
                <li><a href="jobs.html"><i class="fa-solid fa-briefcase"></i> <span>Jobs</span></a></li>
                <li><a href="messages.html"><i class="fa-solid fa-message"></i> <span>Messages</span></a></li>
                <li><a href="dashboard.html"><i class="fa-solid fa-chart-pie"></i> <span>Dashboard</span></a></li>
            </ul>
            <div class="nav-profile">
                <a href="auth.html" class="btn-ghost" style="margin-right: 16px; font-size: 13px;">Logout</a>
                <i class="fa-solid fa-wallet wallet-icon"></i>
                <div class="profile-pic" style="margin-left: 16px;">
                    <img src="https://ui-avatars.com/api/?name=VIJ+User&background=2563eb&color=fff" alt="Profile">
                </div>
            </div>
        </div>
    </nav>
`;

// Synchronously inject the navigation where this script is placed
document.write(universalNav);
