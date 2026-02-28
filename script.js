const tabs = Array.from(document.querySelectorAll('.feed-tab'));
const items = Array.from(document.querySelectorAll('.feed-item'));
const searchInput = document.getElementById('search');
const feed = document.getElementById('feed');
const emptyState = document.getElementById('emptyState');
const revealNodes = Array.from(document.querySelectorAll('[data-reveal]'));

const VOTE_KEY = 'apphunter_votes_v2';
const ACTIVE_TAB_CLASSES = ['bg-gradient-to-r', 'from-brand', 'to-orange-500', 'text-white', 'shadow'];
const INACTIVE_TAB_CLASSES = ['bg-slate-100', 'text-slate-700'];
let activeTab = 'today';

function getVotes() {
  try {
    return JSON.parse(localStorage.getItem(VOTE_KEY) || '{}');
  } catch {
    return {};
  }
}

function setVotes(state) {
  localStorage.setItem(VOTE_KEY, JSON.stringify(state));
}

function setActiveTabStyles(activeTabButton) {
  tabs.forEach((tab) => {
    tab.classList.remove(...ACTIVE_TAB_CLASSES, ...INACTIVE_TAB_CLASSES);
    tab.classList.add(...INACTIVE_TAB_CLASSES);
    tab.setAttribute('aria-selected', 'false');
  });

  activeTabButton.classList.remove(...INACTIVE_TAB_CLASSES);
  activeTabButton.classList.add(...ACTIVE_TAB_CLASSES);
  activeTabButton.setAttribute('aria-selected', 'true');
}

function renderVotes() {
  const votes = getVotes();
  items.forEach((item) => {
    const name = item.dataset.name;
    const base = Number(item.dataset.votes || 0);
    const picked = Boolean(votes[name]);
    const total = base + (picked ? 1 : 0);

    const button = item.querySelector('.vote-btn');
    const count = item.querySelector('.vote-count');

    count.textContent = String(total);
    button.setAttribute('aria-pressed', picked ? 'true' : 'false');
    button.classList.toggle('border-brand', picked);
    button.classList.toggle('bg-orange-50', picked);
  });
}

function sortVisibleByVotes() {
  const visible = items.filter((item) => !item.hidden);
  visible.sort((a, b) => {
    const aVotes = Number(a.querySelector('.vote-count').textContent);
    const bVotes = Number(b.querySelector('.vote-count').textContent);
    return bVotes - aVotes;
  });

  visible.forEach((item) => {
    feed.appendChild(item);
  });
}

function applyFilters() {
  const query = (searchInput.value || '').trim().toLowerCase();

  items.forEach((item) => {
    const tabSet = item.dataset.tab || '';
    const text = [
      item.dataset.name || '',
      item.dataset.tags || '',
      item.querySelector('p')?.textContent || ''
    ].join(' ').toLowerCase();

    const tabMatch = tabSet.includes(activeTab);
    const searchMatch = text.includes(query);
    item.hidden = !(tabMatch && searchMatch);
  });

  sortVisibleByVotes();
  emptyState.classList.toggle('hidden', items.some((item) => !item.hidden));
}

function initRevealAnimations() {
  if (!('IntersectionObserver' in window)) {
    revealNodes.forEach((node) => node.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  revealNodes.forEach((node) => observer.observe(node));
}

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    activeTab = tab.dataset.tab;
    setActiveTabStyles(tab);
    applyFilters();
  });
});

items.forEach((item) => {
  const btn = item.querySelector('.vote-btn');
  btn.addEventListener('click', () => {
    const votes = getVotes();
    const key = item.dataset.name;
    votes[key] = !votes[key];
    setVotes(votes);
    renderVotes();
    sortVisibleByVotes();
  });
});

searchInput.addEventListener('input', applyFilters);

setActiveTabStyles(tabs.find((tab) => tab.dataset.tab === activeTab) || tabs[0]);
renderVotes();
applyFilters();
initRevealAnimations();
