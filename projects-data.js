// projects-data.js
// Add new projects to this array to automatically list them on index.html and projects.html.
window.PORTFOLIO_PROJECTS = [
    {
        slug: "india-trade-dashboard",
        category: "Trade Analytics • Flask & SQLite",
        title: "India Trade Intelligence Dashboard",
        summary: "S&P Global GTA-aligned Import & Export analytics platform with a 2-sheet Excel paste admin backend, fiscal-year range tracking, unit value realization (₹/Unit), contribution funnels, and PDF reporting.",
        impact: "Separates Export (Emerald) and Import (Amber) flows cleanly, prevents mixing incompatible units (KGS vs NOS), and lets non-technical teams publish 12,000+ HSCode rows directly via Excel copy-paste.",
        tags: ["Python", "Flask", "SQLite", "Chart.js", "HSCode Analytics"],
        pagePath: "projects/india-trade-dashboard.html",
        repoUrl: "https://github.com/amangjhadbg-dev/trade-dashboard",
        // Set your hosted Render/Railway URL below (e.g. "https://india-trade-dashboard.onrender.com") to embed live on amanjha.in:
        liveUrl: "",
        featured: true
    },
    {
        slug: "expansion-tracker",
        category: "Market Intelligence • Python & Streamlit",
        title: "Company Expansion Tracker",
        summary: "Automates market growth signal detection using Python and NewsAPI—capturing funding rounds and office openings for strategy and B2B sales teams.",
        impact: "Reduces manual company expansion research time for strategy teams by approximately 70%.",
        tags: ["Python", "Streamlit", "NewsAPI", "Automation"],
        pagePath: "projects/expansion-tracker.html",
        repoUrl: "https://github.com/amangjhadbg-dev/expansion-tracker",
        liveUrl: "https://expansion-tracker-bupmprc93c5hphypekzxgd.streamlit.app/?embed=true",
        featured: true
    }
];

window.renderProjectCards = function (containerId, options) {
    const opts = options || {};
    const basePath = opts.basePath || "";
    const onlyFeatured = Boolean(opts.onlyFeatured);
    const container = document.getElementById(containerId);
    if (!container) return;

    const list = onlyFeatured
        ? window.PORTFOLIO_PROJECTS.filter((p) => p.featured)
        : window.PORTFOLIO_PROJECTS;

    container.innerHTML = list
        .map((p) => {
            const tagsHtml = p.tags
                .map((t) => `<span class="project-tag">${t}</span>`)
                .join("");
            const statusBadge = p.liveUrl
                ? '<span class="project-status live">Live App</span>'
                : '<span class="project-status ready">Backend Ready</span>';
            return `
            <article class="project-card">
                <div>
                    <div class="project-card-top">
                        <span class="project-category">${p.category}</span>
                        ${statusBadge}
                    </div>
                    <h3 class="project-title">${p.title}</h3>
                    <p class="project-summary">${p.summary}</p>
                    <div class="project-tags">${tagsHtml}</div>
                </div>
                <div class="project-actions">
                    <a href="${basePath}${p.pagePath}" class="btn-primary">Open Project</a>
                    <a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn-secondary">GitHub Repo</a>
                </div>
            </article>`;
        })
        .join("");
};
