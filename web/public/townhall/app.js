// ═══════════════════════════════════════════════════════════════════════
// TRANSLUX TOWNHALL — Main Application Controller
// SPA Router, Feature Handlers, Interactive Logic
// ═══════════════════════════════════════════════════════════════════════
import { renderSocial, renderPolitics, renderEducation, renderResources } from './views.js';
import * as D from './data.js';

// ─── STATE ────────────────────────────────────────────────────────────
let currentPillar = 'social';
let quizState = { current: 0, score: 0, answered: false };
let actionStreak = parseInt(localStorage.getItem('th-streak') || '0');

// ─── ROUTER ───────────────────────────────────────────────────────────
const views = { social: renderSocial, politics: renderPolitics, education: renderEducation, resources: renderResources };

function navigate(pillar) {
    if (!views[pillar]) return;
    currentPillar = pillar;
    const content = document.getElementById('app-content');
    content.innerHTML = views[pillar]();
    // Update tab bar
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.pillar === pillar);
    });
    // Post-render hooks
    if (pillar === 'education') initQuiz();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    // Save last pillar
    localStorage.setItem('th-pillar', pillar);
}

// ─── TAB NAVIGATION ───────────────────────────────────────────────────
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => navigate(btn.dataset.pillar));
});

// ─── THEME TOGGLE ─────────────────────────────────────────────────────
const html = document.documentElement;
const savedTheme = localStorage.getItem('th-theme') || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
html.dataset.theme = savedTheme;

document.getElementById('theme-toggle').addEventListener('click', () => {
    const next = html.dataset.theme === 'dark' ? 'light' : 'dark';
    html.dataset.theme = next;
    localStorage.setItem('th-theme', next);
});

// ─── SEARCH ───────────────────────────────────────────────────────────
const searchPanel = document.getElementById('search-panel');
const searchInput = document.getElementById('search-input');
const searchResults = document.getElementById('search-results');

document.getElementById('search-toggle').addEventListener('click', () => {
    searchPanel.classList.toggle('hidden');
    if (!searchPanel.classList.contains('hidden')) searchInput.focus();
});

const searchData = [
    ...D.executiveActions.map(a => ({ title: a.title, desc: a.summary, pillar: 'politics', tag: a.tag })),
    ...D.bills.map(b => ({ title: `${b.state}: ${b.name}`, desc: b.desc, pillar: 'politics', tag: b.type })),
    ...D.lawmakers.map(l => ({ title: l.name, desc: `${l.role} — ${l.state}`, pillar: 'politics', tag: 'Lawmaker' })),
    ...D.organizations.map(o => ({ title: o.name, desc: o.desc, pillar: 'resources', tag: o.category })),
    ...D.glossary.map(g => ({ title: g.term, desc: g.def.substring(0, 80) + '...', pillar: 'education', tag: 'Glossary' })),
    ...D.hotlines.map(h => ({ title: h.name, desc: h.desc, pillar: 'resources', tag: 'Hotline' })),
    ...D.timeline.map(t => ({ title: `${t.year}: ${t.title}`, desc: t.desc, pillar: 'education', tag: 'History' })),
];

searchInput.addEventListener('input', () => {
    const q = searchInput.value.toLowerCase().trim();
    if (q.length < 2) { searchResults.innerHTML = ''; return; }
    const matches = searchData.filter(d => d.title.toLowerCase().includes(q) || d.desc.toLowerCase().includes(q)).slice(0, 8);
    searchResults.innerHTML = matches.length === 0
        ? '<div style="padding:1rem;text-align:center;color:var(--th-text-dim);font-size:.85rem">No results found</div>'
        : matches.map(m => `
      <div class="search-result-item" onclick="window.townhallNav('${m.pillar}');document.getElementById('search-panel').classList.add('hidden')">
        <div class="sr-pillar">${m.pillar}</div>
        <div class="sr-title">${m.title}</div>
        <div class="sr-desc">${m.desc}</div>
      </div>
    `).join('');
});

// ─── ACCESSIBILITY ────────────────────────────────────────────────────
const a11yPanel = document.getElementById('a11y-panel');
document.getElementById('a11y-toggle').addEventListener('click', () => a11yPanel.classList.toggle('hidden'));

document.getElementById('font-size-slider').addEventListener('input', (e) => {
    document.documentElement.style.fontSize = e.target.value + 'px';
    document.getElementById('font-size-val').textContent = e.target.value + 'px';
    localStorage.setItem('th-fontsize', e.target.value);
});

document.getElementById('high-contrast-toggle').addEventListener('change', (e) => {
    document.body.style.filter = e.target.checked ? 'contrast(1.3)' : '';
    localStorage.setItem('th-contrast', e.target.checked);
});

document.getElementById('reduce-motion-toggle').addEventListener('change', (e) => {
    document.body.classList.toggle('reduce-motion', e.target.checked);
    localStorage.setItem('th-reducemotion', e.target.checked);
});

// Restore a11y settings
const savedFontSize = localStorage.getItem('th-fontsize');
if (savedFontSize) {
    document.documentElement.style.fontSize = savedFontSize + 'px';
    document.getElementById('font-size-slider').value = savedFontSize;
    document.getElementById('font-size-val').textContent = savedFontSize + 'px';
}
if (localStorage.getItem('th-contrast') === 'true') {
    document.body.style.filter = 'contrast(1.3)';
    document.getElementById('high-contrast-toggle').checked = true;
}
if (localStorage.getItem('th-reducemotion') === 'true') {
    document.body.classList.add('reduce-motion');
    document.getElementById('reduce-motion-toggle').checked = true;
}

// ─── NOTIFICATIONS ────────────────────────────────────────────────────
document.getElementById('notif-toggle').addEventListener('click', () => {
    document.getElementById('notif-panel').classList.toggle('hidden');
});

// ─── THREAT BANNER ────────────────────────────────────────────────────
document.querySelector('.threat-dismiss').addEventListener('click', () => {
    const banner = document.getElementById('threat-banner');
    banner.classList.add('hidden');
    document.querySelector('.top-bar').style.top = '0';
    localStorage.setItem('th-banner-dismissed', 'true');
});

if (localStorage.getItem('th-banner-dismissed') === 'true') {
    document.getElementById('threat-banner').classList.add('hidden');
    document.querySelector('.top-bar').style.top = '0';
}

// ─── ONBOARDING ───────────────────────────────────────────────────────
const onboardSteps = [
    { icon: '🏳️‍🌈', title: 'Welcome to Townhall', desc: 'Your civic intelligence hub for LGBTQ+ rights — tracking legislation, community action, education, and critical resources.' },
    { icon: '⚖️', title: 'Four Pillars', desc: 'Navigate between Social, Politics, Education, and Resources using the tab bar. Each pillar gives you focused tools and information.' },
    { icon: '🔍', title: 'Search Everything', desc: 'Use the search bar to find bills, organizations, glossary terms, and more across all pillars instantly.' },
    { icon: '🛡️', title: 'Stay Safe & Informed', desc: 'Bookmark important items, check daily actions, and access emergency resources anytime. Your data stays local.' },
];
let onboardIdx = 0;

function renderOnboardStep() {
    const step = onboardSteps[onboardIdx];
    document.getElementById('onboard-step').innerHTML = `
    <span class="onboard-icon">${step.icon}</span>
    <h2>${step.title}</h2>
    <p>${step.desc}</p>
  `;
    document.getElementById('onboard-dots').innerHTML = onboardSteps.map((_, i) =>
        `<span class="onboard-dot ${i === onboardIdx ? 'active' : ''}"></span>`
    ).join('');
    document.getElementById('onboard-next').textContent = onboardIdx === onboardSteps.length - 1 ? 'Get Started →' : 'Next →';
}

if (!localStorage.getItem('th-onboarded')) {
    document.getElementById('onboarding').classList.remove('hidden');
    renderOnboardStep();
}

document.getElementById('onboard-next').addEventListener('click', () => {
    if (onboardIdx < onboardSteps.length - 1) {
        onboardIdx++;
        renderOnboardStep();
    } else {
        document.getElementById('onboarding').classList.add('hidden');
        localStorage.setItem('th-onboarded', 'true');
        showDailyAction();
    }
});

// ─── QUIZ ─────────────────────────────────────────────────────────────
function initQuiz() {
    quizState = { current: 0, score: 0, answered: false };
    renderQuizQuestion();
}

function renderQuizQuestion() {
    const container = document.getElementById('quiz-container');
    if (!container) return;
    const q = D.quizQuestions[quizState.current];
    if (!q) {
        // Show result
        const pct = Math.round((quizState.score / D.quizQuestions.length) * 100);
        container.innerHTML = `
      <div class="quiz-result">
        <div class="score-circle">${pct}%</div>
        <h3 style="margin-bottom:.5rem">You scored ${quizState.score}/${D.quizQuestions.length}</h3>
        <p style="font-size:.85rem;color:var(--th-text-muted);margin-bottom:1rem">${pct >= 70 ? 'Great job! You know your rights.' : 'Keep learning — check the glossary and timeline below!'}</p>
        <button class="btn-primary" onclick="window.townhallRestartQuiz()">🔄 Try Again</button>
      </div>`;
        return;
    }
    container.innerHTML = `
    <div class="quiz-progress">Question ${quizState.current + 1} of ${D.quizQuestions.length}</div>
    <div class="progress-track" style="margin-bottom:1rem"><div class="progress-bar" style="width:${((quizState.current) / D.quizQuestions.length) * 100}%"></div></div>
    <h4 style="margin-bottom:1rem;font-size:.95rem">${q.q}</h4>
    ${q.options.map((opt, i) => `
      <div class="quiz-option" data-idx="${i}" onclick="window.townhallQuizAnswer(${i})">${opt}</div>
    `).join('')}
  `;
}

window.townhallQuizAnswer = (idx) => {
    if (quizState.answered) return;
    quizState.answered = true;
    const q = D.quizQuestions[quizState.current];
    const opts = document.querySelectorAll('.quiz-option');
    opts.forEach((el, i) => {
        if (i === q.correct) el.classList.add('correct');
        else if (i === idx && i !== q.correct) el.classList.add('wrong');
        el.style.pointerEvents = 'none';
    });
    if (idx === q.correct) quizState.score++;
    setTimeout(() => {
        quizState.current++;
        quizState.answered = false;
        renderQuizQuestion();
    }, 1200);
};

window.townhallRestartQuiz = () => initQuiz();

// ─── BOOKMARKS ────────────────────────────────────────────────────────
window.townhallBookmark = (id, title, desc) => {
    const bookmarks = JSON.parse(localStorage.getItem('th-bookmarks') || '[]');
    if (bookmarks.find(b => b.id === id)) return;
    bookmarks.push({ id, title, desc });
    localStorage.setItem('th-bookmarks', JSON.stringify(bookmarks));
    // Visual feedback
    const btn = event.target;
    btn.textContent = '✅ Saved!';
    setTimeout(() => { btn.textContent = '🔖 Save'; }, 1500);
};

window.townhallRemoveBookmark = (id) => {
    let bookmarks = JSON.parse(localStorage.getItem('th-bookmarks') || '[]');
    bookmarks = bookmarks.filter(b => b.id !== id);
    localStorage.setItem('th-bookmarks', JSON.stringify(bookmarks));
    navigate('social');
};

// ─── SHARE ────────────────────────────────────────────────────────────
window.townhallShare = (title, desc) => {
    const modal = document.getElementById('share-modal');
    document.getElementById('share-preview').innerHTML = `<strong>${title}</strong><br><span style="color:var(--th-text-muted)">${desc}</span>`;
    modal.classList.remove('hidden');
    const url = window.location.href;
    modal.querySelectorAll('.share-btn').forEach(btn => {
        btn.onclick = () => {
            const text = `${title} — ${desc}`;
            const p = btn.dataset.platform;
            if (p === 'twitter') window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank');
            else if (p === 'mastodon') window.open(`https://mastodon.social/share?text=${encodeURIComponent(text + ' ' + url)}`, '_blank');
            else if (p === 'bluesky') window.open(`https://bsky.app/intent/compose?text=${encodeURIComponent(text + ' ' + url)}`, '_blank');
            else if (p === 'copy') { navigator.clipboard.writeText(text + ' — ' + url); btn.textContent = '✅ Copied!'; setTimeout(() => { btn.textContent = '📋 Copy Link'; }, 2000); }
        };
    });
};

document.querySelector('.modal-close').addEventListener('click', () => {
    document.getElementById('share-modal').classList.add('hidden');
});

// ─── POLL ─────────────────────────────────────────────────────────────
window.townhallVote = (choice) => {
    if (localStorage.getItem('th-voted')) return;
    localStorage.setItem('th-voted', choice);
    const opts = document.querySelectorAll('.poll-option');
    opts.forEach(o => {
        o.style.pointerEvents = 'none';
        if (o.dataset.vote === choice) o.style.borderColor = 'var(--th-pink)';
    });
};

// ─── FILTER ───────────────────────────────────────────────────────────
window.townhallFilter = (btn, type) => {
    const row = btn.parentElement;
    row.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    const filterVal = btn.textContent.trim();
    if (type === 'action') {
        document.querySelectorAll('#actions-feed .feed-item').forEach(item => {
            item.style.display = (filterVal === 'All' || item.dataset.tag === filterVal) ? '' : 'none';
        });
    } else if (type === 'bill') {
        document.querySelectorAll('#bills-table tbody tr').forEach(row => {
            row.style.display = (filterVal === 'All' || row.dataset.tag === filterVal) ? '' : 'none';
        });
    }
};

// ─── ORG FILTER ───────────────────────────────────────────────────────
window.townhallFilterOrgs = (btn, cat) => {
    btn.parentElement.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('#org-directory .org-card').forEach(card => {
        card.style.display = (cat === 'all' || card.dataset.category === cat) ? '' : 'none';
    });
};

// ─── GLOSSARY SEARCH ──────────────────────────────────────────────────
window.townhallSearchGlossary = (q) => {
    const term = q.toLowerCase();
    document.querySelectorAll('#glossary-list .glossary-item').forEach(item => {
        item.style.display = item.dataset.term.includes(term) ? '' : 'none';
    });
};

// ─── ADVOCACY TOOLKIT ─────────────────────────────────────────────────
const toolkitTexts = [
    `Hello, my name is [YOUR NAME] and I'm a constituent from [YOUR CITY].\n\nI'm calling to urge [REPRESENTATIVE NAME] to oppose HB 1521, which targets transgender individuals and restricts their access to public facilities.\n\nThis legislation is discriminatory and puts vulnerable people at risk. I urge you to vote NO.\n\nThank you for your time.`,
    `Subject: Oppose HB 1521 — Protect Trans Rights\n\nDear [REPRESENTATIVE NAME],\n\nI am writing as your constituent to express my strong opposition to HB 1521. This bill restricts the rights of transgender individuals and sets a dangerous precedent.\n\nI urge you to vote NO on this harmful legislation.\n\nSincerely,\n[YOUR NAME]\n[YOUR ADDRESS]`,
    `🏳️‍🌈 Trans rights are human rights.\n\nHB 1521 targets transgender people's basic right to exist in public. Contact your rep TODAY.\n\n📞 Call: [REP PHONE]\n🗓️ Vote date: [DATE]\n\n#TransRightsAreHumanRights #ProtectTransKids #StopHB1521`
];

window.townhallToolkit = (idx, btn) => {
    btn.parentElement.querySelectorAll('.toolkit-tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('toolkit-text').textContent = toolkitTexts[idx];
};

window.townhallCopyToolkit = () => {
    const text = document.getElementById('toolkit-text').textContent;
    navigator.clipboard.writeText(text);
    const btn = document.querySelector('.copy-btn');
    btn.textContent = '✅ Copied!';
    setTimeout(() => { btn.textContent = '📋 Copy to Clipboard'; }, 2000);
};

// ─── STATE LOOKUP ─────────────────────────────────────────────────────
window.townhallStateLookup = () => {
    const state = document.getElementById('vote-state').value;
    const result = document.getElementById('state-result');
    if (!state || !D.stateResources[state]) { result.innerHTML = ''; return; }
    const s = D.stateResources[state];
    const statusClass = s.status === 'Hostile' ? 'badge-red' : s.status === 'Protective' ? 'badge-green' : 'badge-amber';
    result.innerHTML = `
    <div class="feed-item">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:.5rem">
        <h4>${state}</h4><span class="badge ${statusClass}">${s.status}</span>
      </div>
      <p>${s.notes}</p>
      <div style="margin-top:.75rem;font-size:.8rem"><strong>Local Orgs:</strong> ${s.orgs.join(', ')}</div>
    </div>`;
};

window.townhallResourceFinder = () => {
    const state = document.getElementById('resource-state').value;
    const result = document.getElementById('resource-result');
    if (!state || !D.stateResources[state]) { result.innerHTML = ''; return; }
    const s = D.stateResources[state];
    const statusClass = s.status === 'Hostile' ? 'badge-red' : s.status === 'Protective' ? 'badge-green' : 'badge-amber';
    result.innerHTML = `
    <div class="feed-item">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:.5rem">
        <h4>${state}</h4><span class="badge ${statusClass}">${s.status}</span>
      </div>
      <p style="margin-bottom:.5rem">${s.notes}</p>
      <div style="font-size:.8rem"><strong>Organizations:</strong></div>
      ${s.orgs.map(o => `<div style="font-size:.8rem;padding:.25rem 0">• ${o}</div>`).join('')}
    </div>`;
};

// ─── DAILY ACTION ─────────────────────────────────────────────────────
function showDailyAction() {
    const lastDate = localStorage.getItem('th-daily-date');
    const today = new Date().toISOString().split('T')[0];
    if (lastDate === today) return;
    const action = D.dailyActions[Math.floor(Math.random() * D.dailyActions.length)];
    document.getElementById('daily-title').textContent = action.title;
    document.getElementById('daily-desc').textContent = action.desc;
    document.getElementById('streak-badge').textContent = `🔥 ${actionStreak} day streak`;
    document.getElementById('daily-action').classList.remove('hidden');
}

document.getElementById('daily-complete').addEventListener('click', () => {
    actionStreak++;
    localStorage.setItem('th-streak', actionStreak);
    localStorage.setItem('th-daily-date', new Date().toISOString().split('T')[0]);
    document.getElementById('daily-action').classList.add('hidden');
});

document.getElementById('daily-dismiss').addEventListener('click', () => {
    document.getElementById('daily-action').classList.add('hidden');
});

// ─── GLOBAL NAV HELPER ────────────────────────────────────────────────
window.townhallNav = navigate;

// ─── CLOSE PANELS ON OUTSIDE CLICK ────────────────────────────────────
document.addEventListener('click', (e) => {
    if (!e.target.closest('.a11y-panel') && !e.target.closest('#a11y-toggle')) a11yPanel.classList.add('hidden');
    if (!e.target.closest('.notif-panel') && !e.target.closest('#notif-toggle')) document.getElementById('notif-panel').classList.add('hidden');
});

// ─── INIT ─────────────────────────────────────────────────────────────
const savedPillar = localStorage.getItem('th-pillar') || 'social';
navigate(savedPillar);

// Show daily action if onboarding already done
if (localStorage.getItem('th-onboarded')) {
    setTimeout(showDailyAction, 2000);
}

// ─── SERVICE WORKER REGISTRATION (PWA) ────────────────────────────────
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/townhall/sw.js').catch(() => { });
}
