document.addEventListener('DOMContentLoaded', () => {
    const toggleContainer = document.getElementById('modeToggle');
    const toggleBtns = document.querySelectorAll('.toggle-btn');
    const slider = document.querySelector('.slider');
    
    // Elements to update based on mode
    const feedTitle = document.getElementById('feedTitle');
    const feedPostsContainer = document.getElementById('feedPosts');
    const quickLinksContainer = document.getElementById('quickLinks');
    const rightWidgetTop = document.getElementById('rightWidgetTop');
    const rightWidgetBottom = document.getElementById('rightWidgetBottom');
    
    // Profile Updates
    const sidebarSubtitle = document.getElementById('sidebar-subtitle');
    const stat1Val = document.getElementById('stat-1-val');
    const stat1Lbl = document.getElementById('stat-1-lbl');
    const stat2Val = document.getElementById('stat-2-val');
    const stat2Lbl = document.getElementById('stat-2-lbl');
    const postSpecificAction = document.getElementById('postSpecificAction');

    // --- Mock Data ---

    const data = {
        personal: {
            feedTitle: "Personal Feed",
            subtitle: "Wanderlust | Tech Enthusiast",
            stat1: { val: "1.2k", lbl: "Friends" },
            stat2: { val: "340", lbl: "Photos" },
            postAction: '<i class="fa-solid fa-location-dot"></i> Check in',
            quickLinks: [
                { icon: 'fa-user-group', text: 'Friends' },
                { icon: 'fa-users', text: 'Communities' },
                { icon: 'fa-calendar-day', text: 'Events' },
                { icon: 'fa-bookmark', text: 'Saved Content' }
            ],
            posts: [
                {
                    author: "Sarah Jenkins",
                    authorSub: "2 hours ago",
                    avatar: "https://ui-avatars.com/api/?name=Sarah&background=ec4899&color=fff",
                    content: "Just hiked up Mount Rainier! The views were absolutely breathtaking. So glad to disconnect for a bit. 🏔️✨",
                    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                    likes: 124,
                    comments: 12
                },
                {
                    author: "Mike Ross",
                    authorSub: "5 hours ago",
                    avatar: "https://ui-avatars.com/api/?name=Mike&background=10b981&color=fff",
                    content: "Anyone up for some basketball this weekend at the community center? 🏀",
                    image: null,
                    likes: 45,
                    comments: 8
                }
            ],
            widgetTop: `
                <h3>Suggested Friends <i class="fa-solid fa-circle-info"></i></h3>
                <div class="recommendation-item">
                    <img src="https://ui-avatars.com/api/?name=Jessica&background=f59e0b&color=fff" class="avatar-small">
                    <div class="rec-info">
                        <h4>Jessica Lee</h4>
                        <p>2 mutual friends</p>
                    </div>
                    <button class="btn-secondary" style="font-size:12px; padding: 4px 12px !important;">Add</button>
                </div>
                <div class="recommendation-item">
                    <img src="https://ui-avatars.com/api/?name=Tom&background=4f46e5&color=fff" class="avatar-small">
                    <div class="rec-info">
                        <h4>Tom Hardy</h4>
                        <p>5 mutual friends</p>
                    </div>
                    <button class="btn-secondary" style="font-size:12px; padding: 4px 12px !important;">Add</button>
                </div>
            `,
            widgetBottom: `
                <h3>Upcoming Events <i class="fa-solid fa-calendar"></i></h3>
                <div class="recommendation-item">
                    <div style="background: var(--bg-main); padding: 10px; border-radius: 8px; text-align: center;">
                        <h4 style="color: var(--color-vij-indigo)">OCT</h4>
                        <h3>24</h3>
                    </div>
                    <div class="rec-info">
                        <h4>Local Art Fair</h4>
                        <p>Downtown Square</p>
                    </div>
                </div>
            `
        },
        professional: {
            feedTitle: "Professional Feed",
            subtitle: "Senior Software Engineer @ TechCorp",
            stat1: { val: "500+", lbl: "Connections" },
            stat2: { val: "12k", lbl: "Profile Views" },
            postAction: '<i class="fa-solid fa-file-lines"></i> Article',
            quickLinks: [
                { icon: 'fa-file-pdf', text: 'Resume' },
                { icon: 'fa-briefcase', text: 'Job Applications' },
                { icon: 'fa-chart-line', text: 'Career Roadmap' },
                { icon: 'fa-certificate', text: 'Certifications' }
            ],
            posts: [
                {
                    author: "VIJ News",
                    authorSub: "1 hour ago • Promoted",
                    avatar: "https://ui-avatars.com/api/?name=VIJ&background=6366f1&color=fff",
                    content: "The tech industry is seeing a massive shift towards AI-driven development. Here are the top 5 skills recruiters are looking for in 2026. 🚀📈",
                    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
                    likes: 1054,
                    comments: 89
                },
                {
                    author: "Emily Chen",
                    authorSub: "Technical Recruiter at InnovateInc",
                    avatar: "https://ui-avatars.com/api/?name=Emily&background=3b82f6&color=fff",
                    content: "We are hiring! Looking for talented frontend developers with experience in modern web aesthetics and performance optimization. DM me for details. 💼",
                    image: null,
                    likes: 342,
                    comments: 45
                }
            ],
            widgetTop: `
                <h3>Job Recommendations <i class="fa-solid fa-briefcase"></i></h3>
                <div class="recommendation-item">
                    <img src="https://ui-avatars.com/api/?name=G&background=ea4335&color=fff" class="avatar-small">
                    <div class="rec-info">
                        <h4>Frontend Lead</h4>
                        <p>Google • San Francisco</p>
                    </div>
                    <button class="btn-secondary" style="font-size:12px; padding: 4px 12px !important;">Apply</button>
                </div>
                <div class="recommendation-item">
                    <img src="https://ui-avatars.com/api/?name=M&background=2563eb&color=fff" class="avatar-small">
                    <div class="rec-info">
                        <h4>UI/UX Engineer</h4>
                        <p>Microsoft • Remote</p>
                    </div>
                    <button class="btn-secondary" style="font-size:12px; padding: 4px 12px !important;">Apply</button>
                </div>
            `,
            widgetBottom: `
                <h3>Trending Skills <i class="fa-solid fa-arrow-trend-up"></i></h3>
                <div class="recommendation-item">
                    <div class="rec-info">
                        <h4>1. AI Integration</h4>
                        <p>15k+ jobs hiring</p>
                    </div>
                </div>
                <div class="recommendation-item">
                    <div class="rec-info">
                        <h4>2. WebAssembly</h4>
                        <p>8k+ jobs hiring</p>
                    </div>
                </div>
            `
        }
    };

    // --- Render Functions ---

    function renderFeed(mode) {
        const modeData = data[mode];
        
        // Update texts
        feedTitle.textContent = modeData.feedTitle;
        sidebarSubtitle.textContent = modeData.subtitle;
        stat1Val.textContent = modeData.stat1.val;
        stat1Lbl.textContent = modeData.stat1.lbl;
        stat2Val.textContent = modeData.stat2.val;
        stat2Lbl.textContent = modeData.stat2.lbl;
        postSpecificAction.innerHTML = modeData.postAction;

        // Render Quick Links
        quickLinksContainer.innerHTML = modeData.quickLinks.map(link => `
            <a href="#" class="link-item">
                <i class="fa-solid ${link.icon}"></i>
                <span>${link.text}</span>
            </a>
        `).join('');

        // Render Widgets
        rightWidgetTop.innerHTML = modeData.widgetTop;
        rightWidgetBottom.innerHTML = modeData.widgetBottom;

        // Render Posts
        feedPostsContainer.innerHTML = ''; // Clear
        modeData.posts.forEach((post, index) => {
            const delay = index * 0.1; // staggered animation
            const postHTML = `
                <div class="post-card" style="animation-delay: ${delay}s">
                    <div class="post-header">
                        <img src="${post.avatar}" class="avatar-small">
                        <div class="post-meta">
                            <h3>${post.author}</h3>
                            <p>${post.authorSub}</p>
                        </div>
                        <button style="margin-left:auto; color: var(--text-muted); border:none; background:none; cursor:pointer;"><i class="fa-solid fa-ellipsis"></i></button>
                    </div>
                    <div class="post-content">
                        ${post.content}
                    </div>
                    ${post.image ? `<img src="${post.image}" class="post-image">` : ''}
                    <div class="post-stats">
                        <span><i class="fa-solid fa-heart" style="color:var(--color-error)"></i> ${post.likes}</span>
                        <span>${post.comments} Comments</span>
                    </div>
                    <div class="post-interactions">
                        <button class="interaction-btn"><i class="fa-regular fa-thumbs-up"></i> Like</button>
                        <button class="interaction-btn"><i class="fa-regular fa-comment"></i> Comment</button>
                        <button class="interaction-btn"><i class="fa-solid fa-share"></i> Share</button>
                        <button class="interaction-btn"><i class="fa-regular fa-bookmark"></i> Save</button>
                    </div>
                </div>
            `;
            feedPostsContainer.insertAdjacentHTML('beforeend', postHTML);
        });
    }

    // --- Event Listeners ---

    toggleContainer.addEventListener('click', (e) => {
        const isProfessional = !toggleBtns[0].classList.contains('active');
        
        if (!isProfessional) {
            // Switch to Professional
            toggleBtns[0].classList.remove('active');
            toggleBtns[1].classList.add('active');
            slider.style.transform = 'translateX(100%)';
            // slider color to professional
            slider.style.background = 'linear-gradient(135deg, var(--color-vij-indigo), var(--color-vij-blue))';
            renderFeed('professional');
        } else {
            // Switch to Personal
            toggleBtns[1].classList.remove('active');
            toggleBtns[0].classList.add('active');
            slider.style.transform = 'translateX(0)';
            // slider color to personal
            slider.style.background = 'var(--color-vij-blue)';
            renderFeed('personal');
        }
    });

    // Initialize with Personal mode
    renderFeed('personal');
});
