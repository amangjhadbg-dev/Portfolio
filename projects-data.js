// projects-data.js
// Add new projects to this array to automatically list them on index.html and projects.html.
window.PORTFOLIO_PROJECTS = [
    {
        slug: "india-trade-dashboard",
        category: "Trade Analytics • Flask & PostgreSQL",
        title: "India Trade Intelligence Dashboard",
        summary: "India Import & Export analytics platform with fiscal-year range tracking, unit value realization (₹/Unit), contribution funnels, Import vs. Export balance comparisons, and PDF reporting.",
        impact: "Separates Export (Emerald) and Import (Amber) flows cleanly, prevents mixing incompatible units (KGS vs NOS), and compares 12,000+ HSCode commodities across multi-year financial ranges.",
        tags: ["Python", "Flask", "PostgreSQL", "Chart.js", "HSCode Analytics"],
        pagePath: "projects/india-trade-dashboard.html",
        repoUrl: "https://github.com/amangjhadbg-dev/trade-dashboard",
        // Active custom domain mapped via CNAME to Render:
        liveUrl: "https://trade-dashboard.amanjha.in",
        featured: true
    },
    {
        slug: "custom-crm-software",
        category: "CRM Platform",
        title: "Custom CRM Software",
        summary: "Excel-style CRM platform featuring spreadsheet lead grids, column filtering, custom fields, Outlook/Google/Zoho email sync, WhatsApp & dialer workflows, and team performance analytics.",
        impact: "Combines spreadsheet speed with role-based access control, automated activity logging, product catalog tracking, and unified omnichannel follow-ups.",
        tags: ["Lead Grid", "Omnichannel Email", "WhatsApp & Dialer", "Analytics"],
        pagePath: "projects/custom-crm-software.html",
        liveUrl: "https://b2c-crm-software.amanjha.in",
        liveLabel: "Login / Open App ↗",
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
                ? `<span class="project-status live">${p.statusLabel || "Live App"}</span>`
                : `<span class="project-status ready">${p.statusLabel || "Full-Stack System"}</span>`;
            const liveAction = p.liveUrl
                ? `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn-secondary">${p.liveLabel || "Open Live App ↗"}</a>`
                : "";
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
                    ${liveAction}
                </div>
            </article>`;
        })
        .join("");
};
