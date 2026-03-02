// ===== FILTER =====
let currentFilter = 'all';
function setFilter(el, cat) {
    currentFilter = cat;
    document.querySelectorAll('.filter-tag').forEach(t => t.classList.remove('active'));
    el.classList.add('active');
    filterCards();
}
function filterCards() {
    const q = document.getElementById('searchInput').value.toLowerCase();
    document.querySelectorAll('.card').forEach(card => {
        const cat = card.dataset.category;
        const title = card.dataset.title;
        const matchCat = currentFilter === 'all' || cat === currentFilter;
        const matchSearch = title.includes(q);
        card.style.display = (matchCat && matchSearch) ? '' : 'none';
    });
}

// ===== PAGINATION =====
let currentPage = 2;
const totalPages = 50;
function goPage(p) {
    currentPage = p;
    updatePagination();
}
function changePage(dir) {
    currentPage = Math.max(1, Math.min(totalPages, currentPage + dir));
    updatePagination();
}
function updatePagination() {
    const pag = document.getElementById('pagination');
    const btns = pag.querySelectorAll('.page-btn');
    btns.forEach(b => b.classList.remove('active'));
    // Scroll to top of donations
    document.getElementById('donations').scrollIntoView({ behavior: 'smooth' });
    // Simple visual feedback
    btns.forEach(b => { if (b.textContent == currentPage) b.classList.add('active'); });
}

// ===== FAQ =====
function toggleFaq(btn) {
    const answer = btn.nextElementSibling;
    const chevron = btn.querySelector('.faq-chevron');
    const isOpen = answer.classList.contains('open');
    // Close all
    document.querySelectorAll('.faq-answer').forEach(a => a.classList.remove('open'));
    document.querySelectorAll('.faq-chevron').forEach(c => { c.classList.remove('open'); c.innerHTML = '<polyline points="6 9 12 15 18 9"/>'; });
    if (!isOpen) {
        answer.classList.add('open');
        chevron.classList.add('open');
        chevron.innerHTML = '<polyline points="18 15 12 9 6 15"/>';
    }
}

// ===== PARTNERS MORE =====
let partnersExpanded = false;
function toggleMore() {
    partnersExpanded = !partnersExpanded;
    ['extraPartners1', 'extraPartners2', 'extraPartners3', 'extraPartners4'].forEach(id => {
        document.getElementById(id).classList.toggle('show', partnersExpanded);
    });
    const btn = document.getElementById('moreBtn');
    btn.innerHTML = partnersExpanded
        ? '<span style="font-size:22px;">−</span><span>show less</span>'
        : '<span style="font-size:22px;">+</span><span>and 42 mores</span>';
}

// ===== MODAL =====
const modals = {
    opendata: { title: 'Open Data Platform', text: 'Open Data is a platform where all donation data is publicly available and verifiable. Our open source approach ensures full transparency in how funds are collected and distributed.' },
    video: { title: 'Watch Our Story', text: 'Our video showcases the incredible impact your donations have made across communities affected by disasters, droughts, and humanitarian crises around the world.' },
    all: { title: 'All Donations', text: 'Browse all 2,450+ active donation campaigns across categories including disaster relief, children support, food crisis, health, education, and more.' },
};
function showModal(type, name) {
    const overlay = document.getElementById('modalOverlay');
    if (type === 'donate') {
        document.getElementById('modalTitle').textContent = 'Donate to: ' + name;
        document.getElementById('modalText').textContent = 'Thank you for helping! Choose your donation amount and payment method to complete your contribution.';
    } else if (modals[type]) {
        document.getElementById('modalTitle').textContent = modals[type].title;
        document.getElementById('modalText').textContent = modals[type].text;
    }
    overlay.classList.add('open');
    return false;
}
function closeModal(e) {
    if (!e || e.target === document.getElementById('modalOverlay') || e.target.classList.contains('modal-close')) {
        document.getElementById('modalOverlay').classList.remove('open');
    }
}

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        const target = document.querySelector(a.getAttribute('href'));
        if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
    });
});
