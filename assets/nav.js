// Anashi Help Center sidebar nav — clinic-user audience only.
// Icons are inline SVG matching the real app's stroke-based set.
(function () {
  const ICONS = {
    home:     '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12 12 3l9 9"/><path d="M5 10v10h14V10"/></svg>',
    rocket:   '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M5 15c-1 0-3 2-3 7 5 0 7-2 7-3"/><path d="M9 11a6 6 0 0 0 4 4l5-5a8 8 0 0 0 2-7 8 8 0 0 0-7 2z"/><circle cx="14" cy="10" r="1.4"/></svg>',
    calendar: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
    upload:   '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',
    phoneIn:  '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M15.05 5A5 5 0 0 1 19 8.95M15.05 1A9 9 0 0 1 23 8.94"/><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    settings: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    chart:    '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="15" y2="17"/></svg>',
    help:     '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    ticket:   '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v1a2 2 0 0 0 0 4v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1a2 2 0 0 0 0-4z"/><line x1="10" y1="7" x2="10" y2="17" stroke-dasharray="2 2"/></svg>',
    phoneCall:'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/><path d="M14.05 2a9 9 0 0 1 8 7.94" stroke-dasharray="2 2"/></svg>'
  };

  const NAV = [
    { section: 'Get started' },
    { id: 'index',           label: 'Welcome',          icon: ICONS.home,     href: 'index.html' },
    { id: 'getting-started', label: 'First steps',      icon: ICONS.rocket,   href: 'getting-started.html' },
    { section: 'Daily use' },
    { id: 'appointments',    label: 'Appointments',     icon: ICONS.calendar, href: 'appointments.html' },
    { id: 'follow-up',       label: 'Follow-Up',        icon: ICONS.phoneCall, href: 'follow-up.html' },
    { id: 'bulk-import',     label: 'Bulk import',      icon: ICONS.upload,   href: 'bulk-import.html', tag: 'Tutorial' },
    { id: 'incoming-calls',  label: 'Incoming calls',   icon: ICONS.phoneIn,  href: 'incoming-calls.html' },
    { section: 'Configuration' },
    { id: 'clinic-settings', label: 'Clinic settings',  icon: ICONS.settings, href: 'clinic-settings.html' },
    { id: 'reports',         label: 'Reports',          icon: ICONS.chart,    href: 'reports.html' },
    { section: 'Reference' },
    { id: 'faq',             label: 'FAQ',              icon: ICONS.help,     href: 'faq.html' },
  ];

  const SUPPORT_URL = 'https://www.nashboss.com/anashi-support';

  function render() {
    const root = document.getElementById('doc-sidebar-root');
    if (!root) return;
    const current = root.getAttribute('data-current') || '';

    let html = `
      <a class="doc-brand" href="index.html" style="text-decoration:none;">
        <img class="doc-brand-mark" src="assets/anashi-logo.png" alt="Anashi">
        <div class="doc-brand-text">
          <h1>Anashi</h1>
          <div class="sub">Help Center</div>
        </div>
      </a>
      <div class="doc-nav-scroll">
    `;

    NAV.forEach((item) => {
      if (item.section) {
        html += `<div class="doc-nav-section">${item.section}</div>`;
        return;
      }
      const activeClass = item.id === current ? ' active' : '';
      const tagHtml = item.tag ? `<span class="doc-nav-tag">${item.tag}</span>` : '';
      html += `
        <a class="doc-nav-item${activeClass}" href="${item.href}">
          ${item.icon}
          <span>${item.label}</span>
          ${tagHtml}
        </a>
      `;
    });

    html += `</div>`;

    html += `
      <div class="doc-sidebar-footer">
        <a class="doc-support-btn" href="${SUPPORT_URL}" target="_blank" rel="noopener noreferrer">
          ${ICONS.ticket}
          <span>Submit a Support Ticket</span>
        </a>
      </div>
    `;

    root.innerHTML = html;
  }

  document.addEventListener('DOMContentLoaded', render);
})();
