document.addEventListener('DOMContentLoaded', () => {
    const toggleContainer = document.getElementById('modeToggle');
    const toggleBtns = document.querySelectorAll('.toggle-btn');
    const slider = document.querySelector('.slider');
    
    const dashboardTitle = document.getElementById('dashboardTitle');
    const dashboardSubtitle = document.getElementById('dashboardSubtitle');
    const dashboardTabs = document.getElementById('dashboardTabs');
    const dashboardLeft = document.getElementById('dashboardLeft');
    const dashboardCenter = document.getElementById('dashboardCenter');
    const dashboardRight = document.getElementById('dashboardRight');

    const generateTabsHTML = (tabs) => {
        return tabs.map((tab, i) => `<button class="btn-ghost ${i===0?'active':''}" style="${i===0?'color:var(--color-vij-blue); border-bottom:2px solid var(--color-vij-blue); border-radius:0;':''}">${tab}</button>`).join('');
    };

    const generateListHTML = (title, items) => `
        <div class="widget">
            <h3 style="margin-bottom: 12px; font-size: 14px; text-transform: uppercase; color: var(--text-secondary);">${title}</h3>
            <ul style="list-style: none; display: flex; flex-direction: column; gap: 12px;">
                ${items.map(item => `<li><a href="#" style="color: var(--text-primary); text-decoration: none;">${item}</a></li>`).join('')}
            </ul>
        </div>
    `;

    const widgetData = {
        personal: {
            title: "Personal Dashboard",
            subtitle: "Manage your social life and personal network.",
            tabs: ['Overview', 'Posts', 'Photos', 'Videos', 'Communities', 'Events', 'Saved', 'Activity'],
            left: `
                <div class="widget" style="text-align:center;">
                    <img src="https://ui-avatars.com/api/?name=VIJ+User&background=6366f1&color=fff" style="width:100px; border-radius:50%; border:4px solid #fff; box-shadow:var(--shadow-sm);">
                    <h2 style="margin-top:12px; font-size:18px;">Alex Johnson</h2>
                    <p style="color:var(--text-secondary); font-size:14px;">Photography lover & hiker.</p>
                </div>
                ${generateListHTML('My Profile', ['About Me', 'Interests', 'Achievements', 'Friends', 'Groups', 'Saved Content'])}
            `,
            center: `
                <div class="widget" style="margin-bottom:24px;">
                    <h3><i class="fa-solid fa-chart-line"></i> Personal Activity Feed</h3>
                    <div style="margin-top:16px; display:flex; flex-direction:column; gap:16px;">
                        <div style="display:flex; gap:16px; align-items:center; border-bottom:1px solid var(--border-color); padding-bottom:16px;">
                            <div style="width:40px; height:40px; border-radius:8px; background:rgba(37,99,235,0.1); color:var(--color-vij-blue); display:flex; align-items:center; justify-content:center;"><i class="fa-solid fa-camera"></i></div>
                            <div><p>Posted 3 new photos from the hike.</p><p style="font-size:12px; color:var(--text-muted);">2 hours ago</p></div>
                        </div>
                        <div style="display:flex; gap:16px; align-items:center;">
                            <div style="width:40px; height:40px; border-radius:8px; background:rgba(239,68,68,0.1); color:var(--color-error); display:flex; align-items:center; justify-content:center;"><i class="fa-solid fa-heart"></i></div>
                            <div><p>Liked Sarah's event update.</p><p style="font-size:12px; color:var(--text-muted);">5 hours ago</p></div>
                        </div>
                    </div>
                </div>
            `,
            right: `
                ${generateListHTML('Suggested', ['Suggested Friends', 'Suggested Communities', 'Upcoming Events'])}
            `
        },
        professional: {
            title: "Professional Dashboard",
            subtitle: "Accelerate your career and track applications.",
            tabs: ['Overview', 'Jobs', 'Applications', 'Interviews', 'Portfolio', 'Skills', 'Learning', 'Analytics'],
            left: `
                ${generateListHTML('Professional Tools', ['Professional Profile', 'Resume Center', 'Portfolio', 'Projects', 'Certifications', 'Skills', 'Career Roadmap', 'Learning Hub'])}
            `,
            center: `
                <div class="widget" style="margin-bottom:24px;">
                    <div style="display:grid; grid-template-columns:repeat(4,1fr); gap:16px; text-align:center;">
                        <div><h3 style="font-size:24px; color:var(--color-vij-blue);">842</h3><p style="font-size:12px;">Profile Views</p></div>
                        <div><h3 style="font-size:24px; color:var(--color-vij-indigo);">45</h3><p style="font-size:12px;">Recruiter Views</p></div>
                        <div><h3 style="font-size:24px; color:var(--color-warning);">12</h3><p style="font-size:12px;">Applications</p></div>
                        <div><h3 style="font-size:24px; color:var(--color-success);">85%</h3><p style="font-size:12px;">Skill Score</p></div>
                    </div>
                </div>
                <div class="widget" style="margin-bottom:24px;">
                    <h3><i class="fa-solid fa-layer-group"></i> Application Pipeline</h3>
                    <div style="display:flex; justify-content:space-between; margin-top:16px;">
                        <div style="text-align:center; padding:10px; background:var(--bg-hover); border-radius:8px; flex:1; margin:0 4px;">Applied<br><strong>12</strong></div>
                        <div style="text-align:center; padding:10px; background:rgba(37,99,235,0.1); color:var(--color-vij-blue); border-radius:8px; flex:1; margin:0 4px;">Review<br><strong>4</strong></div>
                        <div style="text-align:center; padding:10px; background:rgba(16,185,129,0.1); color:var(--color-success); border-radius:8px; flex:1; margin:0 4px;">Interview<br><strong>2</strong></div>
                    </div>
                </div>
                <div class="widget">
                    <h3><i class="fa-solid fa-bullseye"></i> Skill Gap Analysis</h3>
                    <div style="margin-top:16px; padding:16px; border:1px solid var(--border-color); border-radius:8px;">
                        <p style="font-size:14px; margin-bottom:8px;">Missing skills for <strong>Senior Frontend Engineer</strong>:</p>
                        <div style="display:flex; gap:8px;">
                            <span class="skill-badge" style="background:rgba(239,68,68,0.1); color:var(--color-error); border:none;">GraphQL</span>
                            <span class="skill-badge" style="background:rgba(239,68,68,0.1); color:var(--color-error); border:none;">CI/CD</span>
                        </div>
                    </div>
                </div>
            `,
            right: `
                ${generateListHTML('Insights', ['Recruiter Activity', 'Industry Insights', 'Salary Insights', 'Learning Progress', 'Upcoming Interviews'])}
            `
        },
        recruiter: {
            title: "Recruiter Dashboard",
            subtitle: "Manage talent pipelines and hire top candidates.",
            tabs: ['Overview', 'Jobs', 'Candidates', 'Pipeline', 'Interviews', 'Offers', 'Analytics', 'Team'],
            left: `
                <div class="widget" style="text-align:center;">
                    <img src="https://ui-avatars.com/api/?name=VIJ+Company&background=0f172a&color=fff" style="width:100px; border-radius:8px; box-shadow:var(--shadow-sm);">
                    <h2 style="margin-top:12px; font-size:18px;">VIJ Corp</h2>
                    <p style="color:var(--color-success); font-size:12px; font-weight:600;"><i class="fa-solid fa-circle-check"></i> Verified Employer</p>
                </div>
                ${generateListHTML('Company Tools', ['Company Profile', 'Job Management', 'Candidate Search', 'Talent Pool', 'Interview Center', 'Offer Management', 'Recruitment Analytics', 'Team Management'])}
            `,
            center: `
                <div class="widget" style="margin-bottom:24px;">
                    <div style="display:grid; grid-template-columns:repeat(4,1fr); gap:16px; text-align:center;">
                        <div><h3 style="font-size:24px; color:var(--color-vij-blue);">12</h3><p style="font-size:12px;">Active Jobs</p></div>
                        <div><h3 style="font-size:24px; color:var(--color-vij-indigo);">342</h3><p style="font-size:12px;">Applications</p></div>
                        <div><h3 style="font-size:24px; color:var(--color-warning);">18</h3><p style="font-size:12px;">Interviews</p></div>
                        <div><h3 style="font-size:24px; color:var(--color-success);">5</h3><p style="font-size:12px;">Hired</p></div>
                    </div>
                </div>
                <div class="widget" style="margin-bottom:24px;">
                    <h3><i class="fa-solid fa-filter"></i> Candidate Pipeline</h3>
                    <div style="display:flex; flex-direction:column; gap:8px; margin-top:16px;">
                        <div style="display:flex; justify-content:space-between; background:var(--bg-hover); padding:12px; border-radius:8px;"><span>Applied</span><strong>150</strong></div>
                        <div style="display:flex; justify-content:space-between; background:rgba(37,99,235,0.1); color:var(--color-vij-blue); padding:12px; border-radius:8px;"><span>Screening</span><strong>45</strong></div>
                        <div style="display:flex; justify-content:space-between; background:rgba(16,185,129,0.1); color:var(--color-success); padding:12px; border-radius:8px;"><span>Final Round</span><strong>8</strong></div>
                    </div>
                </div>
                <div class="widget">
                    <h3><i class="fa-solid fa-star"></i> Top Recent Candidates</h3>
                    <div style="margin-top:16px; display:flex; flex-direction:column; gap:12px;">
                        <div style="display:flex; align-items:center; gap:16px; padding:12px; border:1px solid var(--border-color); border-radius:8px;">
                            <img src="https://ui-avatars.com/api/?name=JS&background=22c55e&color=fff" style="width:40px; border-radius:50%;">
                            <div style="flex:1;"><h4>John Smith</h4><p style="font-size:12px;">5 Yrs Exp • Available Immediately</p></div>
                            <span style="color:var(--color-success); font-weight:600;">98% Match</span>
                        </div>
                    </div>
                </div>
            `,
            right: `
                ${generateListHTML('Action Items', ['Upcoming Interviews', 'Team Tasks', 'Recruiter Notifications', 'AI Hiring Insights'])}
            `
        }
    };

    let activeMode = 'personal';

    function renderDashboard(mode) {
        activeMode = mode;
        let dataKey = mode;
        
        if (mode === 'professional' && window.currentRole === 'recruiter') {
            dataKey = 'recruiter';
        }

        const data = widgetData[dataKey] || widgetData[mode];
        dashboardTitle.textContent = data.title;
        dashboardSubtitle.textContent = data.subtitle;
        
        dashboardTabs.innerHTML = generateTabsHTML(data.tabs);
        
        dashboardLeft.style.opacity = '0';
        dashboardCenter.style.opacity = '0';
        dashboardRight.style.opacity = '0';
        
        setTimeout(() => {
            dashboardLeft.innerHTML = data.left;
            dashboardCenter.innerHTML = data.center;
            dashboardRight.innerHTML = data.right;
            
            dashboardLeft.style.opacity = '1';
            dashboardCenter.style.opacity = '1';
            dashboardRight.style.opacity = '1';
        }, 200);
    }

    window.addEventListener('roleChanged', (e) => {
        renderDashboard(activeMode);
    });

    if (toggleContainer) {
        toggleContainer.addEventListener('click', (e) => {
            const isProfessional = !toggleBtns[0].classList.contains('active');
            
            if (!isProfessional) {
                toggleBtns[0].classList.remove('active');
                toggleBtns[1].classList.add('active');
                slider.style.transform = 'translateX(100%)';
                slider.style.background = 'linear-gradient(135deg, var(--color-vij-indigo), var(--color-vij-blue))';
                renderDashboard('professional');
            } else {
                toggleBtns[1].classList.remove('active');
                toggleBtns[0].classList.add('active');
                slider.style.transform = 'translateX(0)';
                slider.style.background = 'var(--color-vij-blue)';
                renderDashboard('personal');
            }
        });
    }

    if (dashboardCenter) {
        renderDashboard('personal');
    }
});
