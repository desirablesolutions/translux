// ═══════════════════════════════════════════════════════════════════════
// TRANSLUX TOWNHALL — View Renderers (Social, Politics, Education, Resources)
// ═══════════════════════════════════════════════════════════════════════
import * as D from './data.js';

// ─── helpers ──────────────────────────────────────────────────────────
const impactBadge = (impact) => impact === 'critical'
    ? '<span class="badge badge-red">🔴 Critical</span>'
    : '<span class="badge badge-amber">🟠 High</span>';

const statusBadge = (s) => {
    const cls = s.toLowerCase().replace(/[^a-z]/g, '');
    const map = { passed: 'badge-red', active: 'badge-amber', injunction: 'badge-green', vetoedoverride: 'badge-amber' };
    return `<span class="badge ${map[cls] || 'badge-blue'}">${s}</span>`;
};

const scoreBadge = (s) => {
    const map = { 'A+': 'badge-green', 'A': 'badge-green', 'B+': 'badge-blue', 'B': 'badge-blue', 'F': 'badge-red' };
    return `<span class="badge ${map[s] || 'badge-blue'}">${s}</span>`;
};

// ─── SOCIAL VIEW ──────────────────────────────────────────────────────
export function renderSocial() {
    const bookmarks = JSON.parse(localStorage.getItem('th-bookmarks') || '[]');
    return `
<div class="pillar-view" id="view-social">
  <div class="pillar-header">
    <h2 class="glow-text">🏳️‍🌈 Community Hub</h2>
    <p>Connect, organize, and amplify. Your community network.</p>
  </div>

  <!-- LIVE STATS -->
  <div class="section-card">
    <div class="card-title">📊 Live Indicators</div>
    <div class="stat-grid">
      <div class="stat-box danger"><div class="stat-num">530+</div><div class="stat-label">Anti-LGBTQ+ Bills</div></div>
      <div class="stat-box warning"><div class="stat-num">85+</div><div class="stat-label">Signed Laws</div></div>
      <div class="stat-box safe"><div class="stat-num">17</div><div class="stat-label">Shield States</div></div>
      <div class="stat-box info"><div class="stat-num">26</div><div class="stat-label">Hostile States</div></div>
    </div>
  </div>

  <!-- COMMUNITY POLL -->
  <div class="section-card" id="poll-section">
    <div class="card-title">🗳️ Community Sentiment</div>
    <p style="font-size:.85rem;margin-bottom:1rem;color:var(--th-text-muted)">Should we prioritize legal defense funds or mutual aid?</p>
    <div id="poll-container">
      <div class="poll-option" data-vote="legal" onclick="window.townhallVote('legal')">
        <div class="poll-fill" style="width:65%"></div>
        <div class="poll-text"><span>Legal Defense</span><span>65%</span></div>
      </div>
      <div class="poll-option" data-vote="mutual" onclick="window.townhallVote('mutual')">
        <div class="poll-fill" style="width:35%"></div>
        <div class="poll-text"><span>Mutual Aid</span><span>35%</span></div>
      </div>
    </div>
    <div style="font-size:.7rem;color:var(--th-text-dim);text-align:right;margin-top:.5rem">1,240 votes • 2h left</div>
  </div>

  <!-- MUTUAL AID -->
  <div class="section-card">
    <div class="card-title">💸 Mutual Aid Board</div>
    ${D.mutualAid.map(c => `
      <div class="feed-item">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:.5rem">
          <h4>${c.title}</h4>
          <span style="font-size:.8rem;color:var(--th-text-muted)">${c.raised} / ${c.goal}</span>
        </div>
        <div class="progress-track"><div class="progress-bar" style="width:${c.progress}%"></div></div>
        <div class="feed-actions">
          <button class="feed-action-btn" style="color:var(--th-pink)">💜 Fund Impact</button>
          <button class="feed-action-btn share" onclick="window.townhallShare('${c.title}','Mutual Aid: ${c.raised} raised of ${c.goal}')">↗ Share</button>
        </div>
      </div>
    `).join('')}
  </div>

  <!-- TESTIMONIES -->
  <div class="section-card">
    <div class="card-title">💬 Community Voices</div>
    ${D.testimonies.map(t => `
      <div class="testimony">
        <p>${t.text}</p>
        <div class="test-author">${t.author}</div>
      </div>
    `).join('')}
  </div>

  <!-- LEADERBOARD -->
  <div class="section-card">
    <div class="card-title">🏆 Top Advocates</div>
    ${['Jamie D. — 12k', 'Alex T. — 9.4k', 'Org_Equality — 8.1k', 'Rivera M. — 7.2k', 'Sam K. — 6.8k'].map((entry, i) => {
        const [name, score] = entry.split(' — ');
        return `<div class="lb-item"><span class="lb-rank">${i + 1}</span><span class="lb-name">${name}</span><span class="lb-score">${score}</span></div>`;
    }).join('')}
    <a href="https://patreon.com/whoisarepo" class="btn-ghost" style="display:block;text-align:center;margin-top:1rem" target="_blank">Join Network</a>
  </div>

  <!-- LOCAL ACTIONS -->
  <div class="section-card">
    <div class="card-title">📍 Local Action Network</div>
    ${D.localActions.map(g => `
      <div class="feed-item">
        <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:.25rem">
          <strong class="glow-text" style="font-size:.85rem">${g.area}</strong>
          <span style="font-size:.7rem;color:var(--th-text-dim)">${g.name}</span>
        </div>
        <p>${g.action}</p>
        <div class="feed-actions">
          <button class="feed-action-btn" style="color:var(--th-green)">✊ Connect & Act</button>
          <button class="feed-action-btn share" onclick="window.townhallShare('${g.name}','${g.action} in ${g.area}')">↗ Share</button>
        </div>
      </div>
    `).join('')}
  </div>

  <!-- PROTEST CALENDAR -->
  <div class="section-card">
    <div class="card-title">🗓️ Upcoming Events</div>
    ${D.protestEvents.map(ev => {
        const [month, day] = ev.date.split(' ');
        return `
      <div class="feed-item" style="display:flex;align-items:center;gap:1rem">
        <div style="min-width:50px;text-align:center;background:linear-gradient(135deg,var(--th-pink),var(--th-purple));border-radius:10px;padding:.5rem;color:#fff">
          <div style="font-size:1.2rem;font-weight:900;line-height:1">${day}</div>
          <div style="font-size:.6rem;font-weight:700;text-transform:uppercase;letter-spacing:.08em">${month}</div>
        </div>
        <div style="flex:1">
          <h4 style="margin-bottom:.15rem">${ev.title}</h4>
          <span style="font-size:.75rem;color:var(--th-text-dim)">📍 ${ev.loc}</span>
        </div>
      </div>`;
    }).join('')}
  </div>

  <!-- BOOKMARKS -->
  <div class="section-card">
    <div class="card-title">🔖 Saved Items <span style="font-size:.65rem;font-weight:600;color:var(--th-text-dim)">(${bookmarks.length})</span></div>
    ${bookmarks.length === 0
            ? '<p style="font-size:.8rem;color:var(--th-text-dim);text-align:center;padding:1rem">No saved items yet. Bookmark actions and bills to see them here.</p>'
            : bookmarks.map(b => `<div class="feed-item"><h4>${b.title}</h4><p style="font-size:.75rem">${b.desc || ''}</p>
          <button class="feed-action-btn" onclick="window.townhallRemoveBookmark('${b.id}')">🗑️ Remove</button></div>`).join('')
        }
  </div>
</div>`;
}

// ─── POLITICS VIEW ────────────────────────────────────────────────────
export function renderPolitics() {
    return `
<div class="pillar-view" id="view-politics">
  <div class="pillar-header">
    <h2 class="glow-text">⚖️ Political Intelligence</h2>
    <p>Track legislation, executive actions, and lawmaker accountability in real-time.</p>
  </div>

  <!-- EXECUTIVE ACTIONS FEED -->
  <div class="section-card">
    <div class="card-title">⚡ Executive Action Feed <span class="badge badge-red" style="animation:pulse-dot 1.5s infinite">LIVE</span></div>
    <div class="chip-row">
      <button class="chip active" onclick="window.townhallFilter(this,'action')">All</button>
      <button class="chip" onclick="window.townhallFilter(this,'action')">Employment</button>
      <button class="chip" onclick="window.townhallFilter(this,'action')">Identity</button>
      <button class="chip" onclick="window.townhallFilter(this,'action')">Healthcare</button>
      <button class="chip" onclick="window.townhallFilter(this,'action')">Education</button>
    </div>
    <div id="actions-feed">
    ${D.executiveActions.map((a, i) => `
      <div class="feed-item" data-tag="${a.tag}">
        <div class="feed-meta">
          <span class="date">${a.date}</span>
          <span class="badge badge-pink">${a.tag}</span>
          ${impactBadge(a.impact)}
        </div>
        <h4>${a.title}</h4>
        <p>${a.summary}</p>
        <a href="${a.source}" target="_blank" style="font-size:.8rem;font-weight:700;color:var(--th-pink)">View Impact Report ↗</a>
        <div class="feed-actions">
          <button class="feed-action-btn amplify">🔁 Amplify</button>
          <button class="feed-action-btn bookmark" onclick="window.townhallBookmark('action-${i}','${a.title.replace(/'/g, "\\'")}','${a.tag}')">🔖 Save</button>
          <button class="feed-action-btn share" onclick="window.townhallShare('${a.title.replace(/'/g, "\\'")}','${a.summary.replace(/'/g, "\\'").substring(0, 80)}...')">↗ Share</button>
        </div>
      </div>
    `).join('')}
    </div>
  </div>

  <!-- BILL TRACKER -->
  <div class="section-card">
    <div class="card-title">📜 Critical Bill Tracker</div>
    <div class="chip-row">
      <button class="chip active" onclick="window.townhallFilter(this,'bill')">All</button>
      <button class="chip" onclick="window.townhallFilter(this,'bill')">Healthcare</button>
      <button class="chip" onclick="window.townhallFilter(this,'bill')">Education</button>
      <button class="chip" onclick="window.townhallFilter(this,'bill')">Identity</button>
      <button class="chip" onclick="window.townhallFilter(this,'bill')">Sports</button>
    </div>
    <div style="overflow-x:auto" id="bills-table">
      <table class="data-table">
        <thead><tr><th>State</th><th>Bill</th><th>Target</th><th>Status</th></tr></thead>
        <tbody>
        ${D.bills.map((b, i) => `
          <tr data-tag="${b.type}">
            <td>${b.state}</td>
            <td><strong class="glow-text">${b.name}</strong></td>
            <td style="font-family:var(--th-mono);color:var(--th-cyan);font-size:.75rem">${b.type}</td>
            <td>${statusBadge(b.status)}</td>
          </tr>
        `).join('')}
        </tbody>
      </table>
    </div>
  </div>

  <!-- LAWMAKER ACCOUNTABILITY -->
  <div class="section-card">
    <div class="card-title">🏛️ Legislative Accountability</div>
    <div style="overflow-x:auto">
      <table class="data-table">
        <thead><tr><th>Politician</th><th>State</th><th>Key Bills</th><th>Action</th></tr></thead>
        <tbody>
        ${D.lawmakers.map(lm => `
          <tr>
            <td><div><strong>${lm.name}</strong></div><div style="font-size:.7rem;color:var(--th-text-dim)">${lm.role}</div></td>
            <td><span class="badge badge-blue">${lm.state}</span></td>
            <td style="font-size:.75rem;max-width:150px">${lm.bills}</td>
            <td><span class="badge badge-red">${lm.party} — ${lm.action}</span></td>
          </tr>
        `).join('')}
        </tbody>
      </table>
    </div>
  </div>

  <!-- REP SCORECARD -->
  <div class="section-card">
    <div class="card-title">🗳️ Representative Scorecard</div>
    ${D.reps.map(r => `
      <div class="lb-item">
        <div style="flex:1">
          <strong class="glow-text" style="font-size:.85rem">${r.name}</strong>
          <div style="font-size:.65rem;color:var(--th-text-dim);text-transform:uppercase;font-weight:700">${r.state} · ${r.type}</div>
        </div>
        ${scoreBadge(r.score)}
      </div>
    `).join('')}
  </div>

  <!-- ADVOCACY TOOLKIT -->
  <div class="section-card">
    <div class="card-title">📞 Advocacy Toolkit</div>
    <div class="toolkit-tabs">
      <button class="toolkit-tab active" onclick="window.townhallToolkit(0,this)">📞 Call Script</button>
      <button class="toolkit-tab" onclick="window.townhallToolkit(1,this)">✉️ Email Template</button>
      <button class="toolkit-tab" onclick="window.townhallToolkit(2,this)">📱 Social Post</button>
    </div>
    <div class="toolkit-content" id="toolkit-content">
      <pre id="toolkit-text">Hello, my name is [YOUR NAME] and I'm a constituent from [YOUR CITY].

I'm calling to urge [REPRESENTATIVE NAME] to oppose HB 1521, which targets transgender individuals and restricts their access to public facilities.

This legislation is discriminatory and puts vulnerable people at risk. I urge you to vote NO.

Thank you for your time.</pre>
      <button class="copy-btn" onclick="window.townhallCopyToolkit()">📋 Copy to Clipboard</button>
    </div>
  </div>

  <!-- VOTING POWER -->
  <div class="section-card">
    <div class="card-title">🏛️ Voting Power Lookup</div>
    <select class="state-select" id="vote-state" onchange="window.townhallStateLookup()">
      <option value="">Select your state...</option>
      ${Object.keys(D.stateResources).sort().map(s => `<option value="${s}">${s}</option>`).join('')}
    </select>
    <div id="state-result" style="margin-top:1rem"></div>
  </div>
</div>`;
}

// ─── EDUCATION VIEW ───────────────────────────────────────────────────
export function renderEducation() {
    return `
<div class="pillar-view" id="view-education">
  <div class="pillar-header">
    <h2 class="glow-text">📚 Education Center</h2>
    <p>Know your rights, learn the history, and build media literacy.</p>
  </div>

  <!-- KNOW YOUR RIGHTS QUIZ -->
  <div class="section-card" id="quiz-section">
    <div class="card-title">🧠 Know Your Rights Quiz</div>
    <div id="quiz-container"></div>
  </div>

  <!-- GLOSSARY -->
  <div class="section-card">
    <div class="card-title">📖 LGBTQ+ Glossary</div>
    <input type="search" id="glossary-search" placeholder="Search terms..." style="width:100%;background:var(--th-surface);border:1px solid var(--th-glass-border);color:var(--th-text);padding:.6rem .75rem;border-radius:var(--th-radius-xs);font-size:.85rem;margin-bottom:.75rem;outline:none" oninput="window.townhallSearchGlossary(this.value)">
    <div id="glossary-list">
      ${D.glossary.map(g => `
        <div class="glossary-item" data-term="${g.term.toLowerCase()}">
          <div class="gl-term">${g.term}</div>
          <div class="gl-def">${g.def}</div>
        </div>
      `).join('')}
    </div>
  </div>

  <!-- HISTORICAL TIMELINE -->
  <div class="section-card">
    <div class="card-title">📅 Historical Timeline</div>
    <div class="timeline">
      ${D.timeline.map(t => `
        <div class="timeline-item">
          <div class="tl-year">${t.year}</div>
          <div class="tl-title">${t.title}</div>
          <div class="tl-desc">${t.desc}</div>
        </div>
      `).join('')}
    </div>
  </div>

  <!-- MEDIA LITERACY -->
  <div class="section-card">
    <div class="card-title">🔍 Media Literacy Guide</div>
    <p style="font-size:.8rem;color:var(--th-text-muted);margin-bottom:1rem">Tools for identifying misinformation and understanding media framing of LGBTQ+ issues.</p>
    ${D.mediaLiteracyTips.map(tip => `
      <div class="feed-item">
        <h4>${tip.title}</h4>
        <p>${tip.desc}</p>
      </div>
    `).join('')}
  </div>

  <!-- ALLY ACTIONS -->
  <div class="section-card">
    <div class="card-title">🤝 Ally Action Items</div>
    ${D.allyActions.map(a => `
      <div class="feed-item">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:.25rem">
          <h4>${a.title}</h4>
          <span class="badge badge-blue">⏱️ ${a.time}</span>
        </div>
        <p>${a.steps}</p>
        <div class="feed-actions">
          <button class="feed-action-btn" style="color:var(--th-pink)">🚀 Activate Now</button>
          <button class="feed-action-btn share" onclick="window.townhallShare('${a.title}','${a.steps}')">↗ Share</button>
        </div>
      </div>
    `).join('')}
  </div>
</div>`;
}

// ─── RESOURCES VIEW ───────────────────────────────────────────────────
export function renderResources() {
    return `
<div class="pillar-view" id="view-resources">
  <div class="pillar-header">
    <h2 class="glow-text">🛡️ Resources & Support</h2>
    <p>Emergency contacts, legal aid, healthcare access, and organization directory.</p>
  </div>

  <!-- EMERGENCY HOTLINES -->
  <div class="section-card">
    <div class="card-title">🆘 Emergency & Crisis Lines</div>
    ${D.hotlines.map(h => `
      <div class="hotline-card">
        <h4>${h.icon} ${h.name}</h4>
        <div class="hl-desc">${h.desc}</div>
        <a href="tel:${h.phone}" class="hl-phone">📞 ${h.phone}</a>
      </div>
    `).join('')}
  </div>

  <!-- STATE RESOURCE FINDER -->
  <div class="section-card">
    <div class="card-title">📍 State Resource Finder</div>
    <select class="state-select" id="resource-state" onchange="window.townhallResourceFinder()">
      <option value="">Find resources by state...</option>
      ${Object.keys(D.stateResources).sort().map(s => `<option value="${s}">${s}</option>`).join('')}
    </select>
    <div id="resource-result" style="margin-top:1rem"></div>
  </div>

  <!-- ORGANIZATION DIRECTORY -->
  <div class="section-card">
    <div class="card-title">🏢 Organization Directory</div>
    <div class="chip-row">
      <button class="chip active" onclick="window.townhallFilterOrgs(this,'all')">All</button>
      <button class="chip" onclick="window.townhallFilterOrgs(this,'legal')">Legal</button>
      <button class="chip" onclick="window.townhallFilterOrgs(this,'advocacy')">Advocacy</button>
      <button class="chip" onclick="window.townhallFilterOrgs(this,'support')">Support</button>
      <button class="chip" onclick="window.townhallFilterOrgs(this,'education')">Education</button>
    </div>
    <div id="org-directory">
      ${D.organizations.map(o => `
        <div class="org-card" data-category="${o.category}">
          <div class="org-icon">${o.icon}</div>
          <div class="org-info">
            <h4>${o.name}</h4>
            <div class="org-desc">${o.desc}</div>
          </div>
          <a href="${o.url}" target="_blank" class="org-link">Visit ↗</a>
        </div>
      `).join('')}
    </div>
  </div>

  <!-- PATREON -->
  <div class="section-card" style="text-align:center;background:linear-gradient(135deg,rgba(236,72,153,.08),rgba(168,85,247,.06))">
    <div style="font-size:2rem;margin-bottom:.75rem">🏳️‍🌈</div>
    <h3 style="font-size:1.1rem;font-weight:800;margin-bottom:.5rem">Support TRANSLUX</h3>
    <p style="font-size:.85rem;color:var(--th-text-muted);margin-bottom:1rem">Help us keep this civic intelligence platform free and open.</p>
    <a href="https://patreon.com/whoisarepo" class="btn-primary" target="_blank" style="text-decoration:none">💜 Support on Patreon</a>
  </div>

  <!-- FOOTER -->
  <div style="text-align:center;padding:2rem 0;font-size:.75rem;color:var(--th-text-dim);font-weight:600;letter-spacing:.05em">
    TRANSLUX Civic Intelligence · Data via ACLU & MAP · 2025
  </div>
</div>`;
}
