/* ==========================================================================
   REAL ESTATE MASTER HUNGARY - MASTER JAVASCRIPT APP LOGIC
   ========================================================================== */

// 1. GLOBAL DATA STRUCTURES (Easily modified by client)
const EXCHANGE_RATES = {
    HUF: 1,
    EUR: 1 / 390, // 1 EUR = 390 HUF
    USD: 1 / 360  // 1 USD = 360 HUF
};

let currentCurrency = 'HUF';

const PROPERTIES_DATA = [
    {
        id: 1,
        title: "Buda Castle Hill Panoramic Penthouse",
        address: "District I, Budapest (Donáti utca)",
        type: "Penthouse",
        category: "luxury",
        status: "FOR SALE",
        priceHUF: 380000000,
        beds: 4,
        baths: 3,
        sqm: 215,
        images: [
            "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80"
        ]
    },
    {
        id: 2,
        title: "Andrássy Avenue Neo-Classical Residence",
        address: "District V, Budapest (Andrássy út)",
        type: "Apartment",
        category: "sale",
        status: "HOT OFFER",
        priceHUF: 245000000,
        beds: 3,
        baths: 2,
        sqm: 160,
        images: [
            "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80"
        ]
    },
    {
        id: 3,
        title: "Lake Balaton Waterfront Luxury Villa",
        address: "Tihany Peninsula, Lake Balaton",
        type: "Villa",
        category: "luxury",
        status: "EXCLUSIVE",
        priceHUF: 590000000,
        beds: 5,
        baths: 6,
        sqm: 420,
        images: [
            "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80"
        ]
    },
    {
        id: 4,
        title: "Palace District Executive Loft",
        address: "District VIII, Budapest (Bródy Sándor u.)",
        type: "Apartment",
        category: "rent",
        status: "FOR RENT",
        priceHUF: 1100000, // Monthly rent in HUF
        isRent: true,
        beds: 2,
        baths: 2,
        sqm: 110,
        images: [
            "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80"
        ]
    },
    {
        id: 5,
        title: "Rose Hill Private Estate & Spa",
        address: "District XII, Budapest (Rózsadomb)",
        type: "Villa",
        category: "luxury",
        status: "NEW",
        priceHUF: 480000000,
        beds: 6,
        baths: 5,
        sqm: 380,
        images: [
            "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=800&q=80"
        ]
    },
    {
        id: 6,
        title: "Debrecen Tech Corridor Prime Plot",
        address: "Debrecen Industrial Park Zone",
        type: "Land",
        category: "sale",
        status: "INVESTMENT",
        priceHUF: 185000000,
        beds: 0,
        baths: 0,
        sqm: 2500,
        images: [
            "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1628744876497-eb30460be9f6?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80"
        ]
    }
];

let LEADS_DATA = [
    { id: 101, name: "Dr. Gábor Kovács", email: "gabor.k@meduniv.hu", phone: "+36 30 452 9811", property: "Buda Castle Penthouse", status: "Negotiating", source: "Website", agent: "István Varga" },
    { id: 102, name: "Sophie Laurent", email: "s.laurent@paris-invest.fr", phone: "+33 6 12 34 56 78", property: "Lake Balaton Villa", status: "Viewing", source: "Referral", agent: "Katalin Molnár" },
    { id: 103, name: "Markus Weber", email: "mweber@vienna-capital.at", phone: "+43 664 1234567", property: "Andrássy Residence", status: "New", source: "Social Media", agent: "Zoltán Nagy" },
    { id: 104, name: "Dr. Péter Horváth", email: "peter.h@lawbudapest.hu", phone: "+36 70 891 2345", property: "Rose Hill Private Estate", status: "Closed/Won", source: "Open House", agent: "Eszter Szabó" },
    { id: 105, name: "Elena Rostova", email: "elena.r@globaltech.io", phone: "+44 7911 123456", property: "Palace District Loft", status: "Contacted", source: "Website", agent: "István Varga" }
];

const TESTIMONIALS_DATA = [
    {
        name: "Jean-Pierre & Claire Dubois",
        role: "Private Investors from Lyon, France",
        photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
        rating: 5,
        quote: "Real Estate Master Hungary facilitated our guest investor visa seamlessly. Their market intelligence and legal team secured us a phenomenal Buda Castle penthouse that has appreciated over 18% in two years!"
    },
    {
        name: "Dr. Miklós Tóth",
        role: "Tech Entrepreneur, Budapest",
        photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
        rating: 5,
        quote: "As a local seller, I wanted discretion and top-tier presentation. István and his team staged my Rózsadomb villa perfectly and found an international buyer above asking price in under 3 weeks."
    },
    {
        name: "Alexander & Sarah Vance",
        role: "Expatriate Executives from London",
        photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
        rating: 5,
        quote: "The live currency tools and financial guidance on their portal gave us complete confidence. Highly professional, responsive, and thoroughly knowledgeable about Hungarian property law."
    },
    {
        name: "Beatrix von Habsburg",
        role: "Heritage Property Investor, Vienna",
        photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
        rating: 5,
        quote: "Unmatched expertise in District V and Andrássy Avenue heritage buildings. Real Estate Master Hungary is the gold standard for luxury property in Central Europe."
    }
];

const BLOGS_DATA = [
    {
        id: 1,
        category: "Market Trends",
        date: "July 18, 2026",
        title: "Budapest Property Price Outlook: 2026-2028 Forecast",
        excerpt: "Analyzing infrastructure expansion, Golden Visa demand, and yield projections across Buda and Pest districts.",
        image: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=600&q=80",
        content: `Budapest remains one of the most lucrative real estate markets in Central Europe, offering average rental yields of 6.2% to 7.5%. In 2026, prime locations in District I, V, and XII have experienced a steady 9.4% annual capital appreciation. 

Key drivers include the newly expanded Guest Investor Visa (Golden Visa) program requiring real estate investment, modernizing transport networks, and growing corporate relocations to Hungary's capital.`
    },
    {
        id: 2,
        category: "Buying Guides",
        date: "July 10, 2026",
        title: "Navigating Legal Permitting for Non-EU Real Estate Buyers",
        excerpt: "Step-by-step guide to land registry clearance, government permits, and escrow safety in Hungary.",
        image: "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=600&q=80",
        content: `Acquiring property in Hungary as an international buyer is straightforward, transparent, and legally secure. Foreign citizens require a routine administrative permit from the Budapest Metropolitan Government Office, which is typically granted within 15 to 30 days.

Our in-house legal counsel manages all title deed verification, escrow deposits, and land registry (Földhivatal) registrations on your behalf.`
    },
    {
        id: 3,
        category: "Interior Tips",
        date: "June 28, 2026",
        title: "Staging Heritage Apartments for Maximum Rental ROI",
        excerpt: "How blending 19th-century ceiling moldings with modern Scandinavian furniture boosts Airbnb & long-term yields.",
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&q=80",
        content: `Budapest's historic apartments feature high ceilings (3.8m+), grand double doors, and original parquet flooring. Combining these architectural elements with minimalistic modern lighting, smart home automation, and luxury staging raises monthly rental income by up to 35%.`
    }
];

let compareList = [];
let favoritesList = JSON.parse(localStorage.getItem('remh_favorites')) || [];

// 2. HELPER FUNCTIONS
function formatPrice(amountHUF, isRent = false) {
    const rate = EXCHANGE_RATES[currentCurrency];
    const converted = amountHUF * rate;
    
    let symbol = 'Ft';
    if (currentCurrency === 'EUR') symbol = '€';
    if (currentCurrency === 'USD') symbol = '$';

    let formattedNumber = Math.round(converted).toLocaleString('en-US');
    if (isRent) {
        return `${symbol} ${formattedNumber} / mo`;
    }
    return `${symbol} ${formattedNumber}`;
}

function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `<i class="fa-solid ${type === 'success' ? 'fa-circle-check' : 'fa-circle-info'}"></i> <span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideInRight 0.4s ease reverse forwards';
        setTimeout(() => toast.remove(), 400);
    }, 3500);
}

// 3. INITIALIZATION ON DOM LOADED
document.addEventListener('DOMContentLoaded', () => {
    // Initialize AOS Animations
    AOS.init({
        duration: 800,
        once: true,
        offset: 100
    });

    // Hide Preloader
    window.addEventListener('load', () => {
        const preloader = document.getElementById('preloader');
        preloader.classList.add('fade-out');
    });

    // Theme Switcher Logic
    initTheme();
    
    // Header Scroll Effect
    initHeaderScroll();

    // Render Initial Components
    renderProperties('all');
    renderTestimonials();
    renderBlogs();
    renderLeadTable();
    initCharts();

    // Event Listeners Setup
    setupEventListeners();
    setupFinancialCalculators();
    setupStatsCounter();
});

// 4. THEME & HEADER INTERACTIVITY
function initTheme() {
    const themeBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const savedTheme = localStorage.getItem('remh_theme') || 'light';

    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        themeIcon.className = 'fa-solid fa-sun';
    }

    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        const isDark = document.body.classList.contains('dark-theme');
        localStorage.setItem('remh_theme', isDark ? 'dark' : 'light');
        themeIcon.className = isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
        showToast(`Switched to ${isDark ? 'Dark' : 'Light'} Mode`, 'info');
    });
}

function initHeaderScroll() {
    const header = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    mobileBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// 5. PROPERTY SHOWCASE RENDER & CAROUSEL
function renderProperties(filterCategory = 'all') {
    const grid = document.getElementById('properties-grid');
    grid.innerHTML = '';

    const filtered = PROPERTIES_DATA.filter(p => {
        if (filterCategory === 'all') return true;
        if (filterCategory === 'sale') return !p.isRent;
        if (filterCategory === 'rent') return p.isRent;
        if (filterCategory === 'luxury') return p.category === 'luxury';
        return true;
    });

    filtered.forEach((p, idx) => {
        const isFav = favoritesList.includes(p.id);
        const isCompared = compareList.includes(p.id);

        const card = document.createElement('div');
        card.className = 'property-card';
        card.setAttribute('data-aos', 'fade-up');
        card.setAttribute('data-aos-delay', (idx * 100).toString());

        card.innerHTML = `
            <div class="card-media">
                <span class="badge-status">${p.status}</span>
                <button class="favorite-btn ${isFav ? 'active' : ''}" onclick="toggleFavorite(${p.id})">
                    <i class="fa-${isFav ? 'solid' : 'regular'} fa-heart"></i>
                </button>
                <img src="${p.images[0]}" alt="${p.title}" class="carousel-img" id="card-img-${p.id}">
                
                <div class="carousel-dots-overlay">
                    ${p.images.map((img, i) => `
                        <button class="dot-btn ${i === 0 ? 'active' : ''}" onclick="changeCardImage(${p.id}, ${i}, event)"></button>
                    `).join('')}
                </div>
            </div>

            <div class="card-body">
                <div class="card-price">${formatPrice(p.priceHUF, p.isRent)}</div>
                <h3 class="card-title">${p.title}</h3>
                <p class="card-address"><i class="fa-solid fa-location-dot gold-icon"></i> ${p.address}</p>

                <div class="card-specs">
                    <span class="spec-item"><i class="fa-solid fa-bed"></i> ${p.beds > 0 ? p.beds + ' Beds' : 'N/A'}</span>
                    <span class="spec-item"><i class="fa-solid fa-bath"></i> ${p.baths > 0 ? p.baths + ' Baths' : 'N/A'}</span>
                    <span class="spec-item"><i class="fa-solid fa-ruler-combined"></i> ${p.sqm} m²</span>
                </div>

                <div class="card-footer-flex">
                    <label class="compare-checkbox-label">
                        <input type="checkbox" ${isCompared ? 'checked' : ''} onchange="toggleCompare(${p.id})">
                        <span>Compare Spec</span>
                    </label>
                    <button class="btn btn-sm btn-outline" onclick="showToast('Inquiry sent for ${p.title}', 'success')">Details</button>
                </div>
            </div>
        `;

        grid.appendChild(card);
    });
}

function changeCardImage(propId, imageIndex, event) {
    if (event) event.stopPropagation();
    const prop = PROPERTIES_DATA.find(p => p.id === propId);
    if (!prop) return;

    const imgEl = document.getElementById(`card-img-${propId}`);
    if (imgEl) {
        imgEl.src = prop.images[imageIndex];
    }

    const cardMedia = imgEl.closest('.card-media');
    const dots = cardMedia.querySelectorAll('.dot-btn');
    dots.forEach((dot, i) => {
        if (i === imageIndex) dot.classList.add('active');
        else dot.classList.remove('active');
    });
}

function toggleFavorite(propId) {
    const index = favoritesList.indexOf(propId);
    if (index > -1) {
        favoritesList.splice(index, 1);
        showToast("Removed from saved favorites", "info");
    } else {
        favoritesList.push(propId);
        showToast("Property saved to your favorites ❤️", "success");
    }
    localStorage.setItem('remh_favorites', JSON.stringify(favoritesList));
    renderProperties(document.querySelector('.filter-btn.active').dataset.filter);
}

function toggleCompare(propId) {
    const index = compareList.indexOf(propId);
    if (index > -1) {
        compareList.splice(index, 1);
    } else {
        if (compareList.length >= 3) {
            showToast("Maximum 3 properties can be compared at once.", "info");
            renderProperties(document.querySelector('.filter-btn.active').dataset.filter);
            return;
        }
        compareList.push(propId);
        showToast("Added to property comparison tray", "success");
    }
    updateCompareTray();
    renderProperties(document.querySelector('.filter-btn.active').dataset.filter);
}

function updateCompareTray() {
    const tray = document.getElementById('sticky-compare-tray');
    const countEl = document.getElementById('compare-count');
    const previewEl = document.getElementById('tray-items-preview');

    countEl.textContent = compareList.length;

    if (compareList.length >= 2) {
        tray.classList.add('active');
    } else {
        tray.classList.remove('active');
    }

    previewEl.innerHTML = compareList.map(id => {
        const prop = PROPERTIES_DATA.find(p => p.id === id);
        return `<img src="${prop.images[0]}" alt="${prop.title}" class="tray-thumb" title="${prop.title}">`;
    }).join('');
}

// 6. FINANCIAL CALCULATORS LOGIC
function setupFinancialCalculators() {
    // Mortgage Calculator
    const calcPrice = document.getElementById('calc-price');
    const calcDown = document.getElementById('calc-down');
    const calcRate = document.getElementById('calc-rate');
    const calcTerm = document.getElementById('calc-term');

    function updateMortgage() {
        const price = parseFloat(calcPrice.value);
        const downPct = parseFloat(calcDown.value);
        const rate = parseFloat(calcRate.value) / 100 / 12;
        const termMonths = parseFloat(calcTerm.value) * 12;

        const downAmount = price * (downPct / 100);
        const loanAmount = price - downAmount;

        let monthlyPayment = 0;
        if (rate > 0) {
            monthlyPayment = loanAmount * (rate * Math.pow(1 + rate, termMonths)) / (Math.pow(1 + rate, termMonths) - 1);
        } else {
            monthlyPayment = loanAmount / termMonths;
        }

        document.getElementById('calc-price-display').textContent = formatPrice(price);
        document.getElementById('calc-down-display').textContent = `${downPct}% (${formatPrice(downAmount)})`;
        document.getElementById('calc-rate-display').textContent = `${calcRate.value}%`;
        document.getElementById('calc-term-display').textContent = `${calcTerm.value} Years`;

        document.getElementById('calc-monthly-payment').textContent = formatPrice(monthlyPayment) + " / mo";
        
        // Show alt currency equivalent
        const eurVal = Math.round(monthlyPayment * EXCHANGE_RATES.EUR);
        document.getElementById('calc-monthly-alt').textContent = `~ € ${eurVal.toLocaleString()} EUR / mo`;

        // Update Circular DTI Progress Ring (Assume DTI benchmark)
        const dtiCircle = document.getElementById('dti-progress-ring');
        const maxCircumference = 251.2; // 2 * pi * 40
        const dtiPercent = Math.min(Math.round((monthlyPayment / 2000000) * 100), 100); // normalized against 2M HUF avg income
        const offset = maxCircumference - (dtiPercent / 100) * maxCircumference;
        dtiCircle.style.strokeDashoffset = offset;
        document.getElementById('dti-percent').textContent = `${dtiPercent}%`;
    }

    [calcPrice, calcDown, calcRate, calcTerm].forEach(input => {
        input.addEventListener('input', updateMortgage);
    });
    updateMortgage();

    // Currency Converter
    const convAmount = document.getElementById('conv-amount');
    const convFrom = document.getElementById('conv-from');
    const convTo = document.getElementById('conv-to');
    const convResult = document.getElementById('conv-result-val');
    const swapBtn = document.getElementById('conv-swap-btn');

    function convertCurrency() {
        const val = parseFloat(convAmount.value) || 0;
        const from = convFrom.value;
        const to = convTo.value;

        // Convert to HUF first then to Target
        const inHUF = val / EXCHANGE_RATES[from];
        const targetVal = inHUF * EXCHANGE_RATES[to];

        convResult.value = Math.round(targetVal).toLocaleString('en-US');
    }

    [convAmount, convFrom, convTo].forEach(el => el.addEventListener('input', convertCurrency));
    swapBtn.addEventListener('click', () => {
        const temp = convFrom.value;
        convFrom.value = convTo.value;
        convTo.value = temp;
        convertCurrency();
    });
    convertCurrency();
}

// 7. MARKET DASHBOARD & CHARTS (Chart.js)
function initCharts() {
    // Chart 1: Monthly Lead Generation
    const ctxLeads = document.getElementById('chart-leads-monthly').getContext('2d');
    new Chart(ctxLeads, {
        type: 'bar',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [{
                label: 'Active Inquiries',
                data: [18, 22, 28, 35, 42, 50, 64, 58, 62, 70, 78, 85],
                backgroundColor: 'rgba(201, 168, 76, 0.85)',
                borderColor: '#C9A84C',
                borderRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y: { grid: { color: 'rgba(255,255,255,0.05)' } },
                x: { grid: { display: false } }
            }
        }
    });

    // Chart 2: Lead Sources Doughnut
    const ctxSources = document.getElementById('chart-lead-sources').getContext('2d');
    new Chart(ctxSources, {
        type: 'doughnut',
        data: {
            labels: ['Website Form', 'Client Referral', 'Social Media', 'Open House', 'Cold Outreach'],
            datasets: [{
                data: [40, 25, 18, 12, 5],
                backgroundColor: ['#0A1E2F', '#C9A84C', '#3B82F6', '#A855F7', '#10B981'],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'right' } }
        }
    });

    // Chart 3: Budapest Price Index Line Chart
    const ctxPrice = document.getElementById('chart-price-index').getContext('2d');
    new Chart(ctxPrice, {
        type: 'line',
        data: {
            labels: ['2022 Q1', '2022 Q4', '2023 Q2', '2024 Q1', '2024 Q4', '2025 Q2', '2026 Q1', '2026 Q3'],
            datasets: [{
                label: 'Budapest Avg. Price (€ / m²)',
                data: [2100, 2350, 2500, 2750, 2900, 3150, 3400, 3650],
                borderColor: '#C9A84C',
                backgroundColor: 'rgba(201, 168, 76, 0.1)',
                fill: true,
                tension: 0.3,
                pointRadius: 5,
                pointHoverRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: true } },
            scales: {
                y: { grid: { color: 'rgba(255,255,255,0.05)' } }
            }
        }
    });
}

// 8. LEAD SHEET MANAGEMENT & CSV EXPORT
function renderLeadTable(data = LEADS_DATA) {
    const tbody = document.getElementById('lead-table-body');
    tbody.innerHTML = '';

    data.forEach(lead => {
        const tr = document.createElement('tr');
        
        let statusClass = 'new';
        if (lead.status === 'Contacted') statusClass = 'contacted';
        if (lead.status === 'Viewing') statusClass = 'viewing';
        if (lead.status === 'Negotiating') statusClass = 'negotiating';
        if (lead.status === 'Closed/Won') statusClass = 'closed';

        tr.innerHTML = `
            <td><strong>${lead.name}</strong></td>
            <td><div>${lead.email}</div><small class="text-muted">${lead.phone}</small></td>
            <td>${lead.property}</td>
            <td><span class="badge-lead ${statusClass}">${lead.status}</span></td>
            <td>${lead.source}</td>
            <td><i class="fa-solid fa-user-shield gold-icon"></i> ${lead.agent}</td>
        `;
        tbody.appendChild(tr);
    });
}

function exportLeadCSV() {
    let csvContent = "data:text/csv;charset=utf-8,Lead Name,Email,Phone,Property Interested,Status,Source,Assigned Agent\n";
    
    LEADS_DATA.forEach(lead => {
        const row = `"${lead.name}","${lead.email}","${lead.phone}","${lead.property}","${lead.status}","${lead.source}","${lead.agent}"`;
        csvContent += row + "\n";
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "Real_Estate_Master_Hungary_Leads.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast("Downloaded Lead Data CSV File", "success");
}

// 9. TESTIMONIAL CAROUSEL SLIDER
function renderTestimonials() {
    const container = document.getElementById('testimonial-container');
    const dotsContainer = document.getElementById('testimonial-dots');
    container.innerHTML = '';
    dotsContainer.innerHTML = '';

    TESTIMONIALS_DATA.forEach((t, i) => {
        const slide = document.createElement('div');
        slide.className = `testimonial-slide ${i === 0 ? 'active' : ''}`;
        slide.innerHTML = `
            <img src="${t.photo}" alt="${t.name}" class="client-avatar">
            <div class="stars">${'<i class="fa-solid fa-star"></i>'.repeat(t.rating)}</div>
            <p class="testimonial-quote">"${t.quote}"</p>
            <div class="client-name">${t.name}</div>
            <div class="client-role">${t.role}</div>
        `;
        container.appendChild(slide);

        const dot = document.createElement('button');
        dot.className = `dot-btn ${i === 0 ? 'active' : ''}`;
        dot.onclick = () => setTestimonialSlide(i);
        dotsContainer.appendChild(dot);
    });

    // Carousel Timer
    setInterval(() => {
        let activeIdx = TESTIMONIALS_DATA.findIndex((_, idx) => 
            container.children[idx].classList.contains('active')
        );
        let nextIdx = (activeIdx + 1) % TESTIMONIALS_DATA.length;
        setTestimonialSlide(nextIdx);
    }, 6000);
}

function setTestimonialSlide(index) {
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('#testimonial-dots .dot-btn');

    slides.forEach((s, i) => {
        if (i === index) s.classList.add('active');
        else s.classList.remove('active');
    });

    dots.forEach((d, i) => {
        if (i === index) d.classList.add('active');
        else d.classList.remove('active');
    });
}

// 10. BLOGS & MODAL RENDER
function renderBlogs() {
    const grid = document.getElementById('blog-grid');
    grid.innerHTML = '';

    BLOGS_DATA.forEach(b => {
        const card = document.createElement('div');
        card.className = 'blog-card';
        card.setAttribute('data-aos', 'fade-up');

        card.innerHTML = `
            <img src="${b.image}" alt="${b.title}" class="blog-img">
            <div class="blog-body">
                <span class="blog-category">${b.category}</span>
                <h3 class="blog-title">${b.title}</h3>
                <p class="blog-excerpt">${b.excerpt}</p>
                <div class="blog-footer">
                    <span><i class="fa-regular fa-calendar"></i> ${b.date}</span>
                    <span class="gold-link" onclick="openBlogModal(${b.id})">Read Article <i class="fa-solid fa-arrow-right"></i></span>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

function openBlogModal(blogId) {
    const blog = BLOGS_DATA.find(b => b.id === blogId);
    if (!blog) return;

    document.getElementById('blog-modal-title').textContent = blog.title;
    document.getElementById('blog-modal-content').innerHTML = `
        <img src="${blog.image}" style="width:100%; height:250px; object-fit:cover; border-radius:8px; margin-bottom:15px;">
        <p class="text-muted" style="margin-bottom:15px;"><strong>Category:</strong> ${blog.category} | <strong>Published:</strong> ${blog.date}</p>
        <div style="line-height:1.7;">${blog.content.replace(/\n/g, '<br><br>')}</div>
    `;
    document.getElementById('blog-modal').classList.add('show');
}

// 11. STATS COUNTER ANIMATION
function setupStatsCounter() {
    const counters = document.querySelectorAll('.stat-number, .stat-number-float');
    let animated = false;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                animated = true;
                counters.forEach(counter => {
                    const target = parseFloat(counter.getAttribute('data-target'));
                    const isFloat = counter.classList.contains('stat-number-float');
                    let count = 0;
                    const speed = target / 50;

                    const updateCount = () => {
                        count += speed;
                        if (count < target) {
                            counter.textContent = isFloat ? count.toFixed(1) : Math.ceil(count).toLocaleString();
                            setTimeout(updateCount, 30);
                        } else {
                            counter.textContent = isFloat ? target.toFixed(1) : target.toLocaleString() + "+";
                        }
                    };
                    updateCount();
                });
            }
        });
    }, { threshold: 0.5 });

    const statsStrip = document.querySelector('.stats-strip');
    if (statsStrip) observer.observe(statsStrip);
}

// 12. EVENT LISTENERS SETUP
function setupEventListeners() {
    // Currency Selector Dropdown
    const currToggleBtn = document.getElementById('currency-toggle-btn');
    const currDropdown = document.getElementById('currency-dropdown');

    currToggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        currDropdown.classList.toggle('show');
    });

    document.addEventListener('click', () => currDropdown.classList.remove('show'));

    document.querySelectorAll('.currency-option').forEach(opt => {
        opt.addEventListener('click', (e) => {
            document.querySelectorAll('.currency-option').forEach(o => o.classList.remove('active'));
            opt.classList.add('active');
            
            currentCurrency = opt.dataset.currency;
            document.getElementById('current-currency-code').textContent = currentCurrency;
            document.getElementById('current-currency-symbol').textContent = currentCurrency === 'HUF' ? 'Ft' : (currentCurrency === 'EUR' ? '€' : '$');
            
            showToast(`Currency updated to ${currentCurrency}`, 'info');
            renderProperties(document.querySelector('.filter-btn.active').dataset.filter);
        });
    });

    // Filter Buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderProperties(btn.dataset.filter);
        });
    });

    // Hero Search Button
    document.getElementById('hero-search-btn').addEventListener('click', () => {
        const location = document.getElementById('search-location').value;
        const type = document.getElementById('search-type').value;
        showToast(`Searching for ${type} in ${location}...`, 'info');
        document.getElementById('properties').scrollIntoView({ behavior: 'smooth' });
    });

    document.getElementById('search-price').addEventListener('input', (e) => {
        document.getElementById('price-slider-value').textContent = formatPrice(parseFloat(e.target.value));
    });

    // Lead Search Input
    document.getElementById('lead-search-input').addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const filtered = LEADS_DATA.filter(l => 
            l.name.toLowerCase().includes(query) || 
            l.property.toLowerCase().includes(query) ||
            l.email.toLowerCase().includes(query)
        );
        renderLeadTable(filtered);
    });

    // Export CSV Button
    document.getElementById('export-csv-btn').addEventListener('click', exportLeadCSV);

    // Add Lead Modal Trigger
    const addLeadModal = document.getElementById('add-lead-modal');
    document.getElementById('add-lead-btn').addEventListener('click', () => addLeadModal.classList.add('show'));
    document.getElementById('close-add-lead-modal').addEventListener('click', () => addLeadModal.classList.remove('show'));

    document.getElementById('add-lead-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const newLead = {
            id: Date.now(),
            name: document.getElementById('new-lead-name').value,
            email: document.getElementById('new-lead-email').value,
            phone: document.getElementById('new-lead-phone').value || '+36 30 000 0000',
            property: document.getElementById('new-lead-property').value || 'General Inquiry',
            status: document.getElementById('new-lead-status').value,
            source: document.getElementById('new-lead-source').value,
            agent: document.getElementById('new-lead-agent').value
        };

        LEADS_DATA.unshift(newLead);
        renderLeadTable();
        addLeadModal.classList.remove('show');
        document.getElementById('add-lead-form').reset();
        showToast("New client lead successfully added to dashboard", "success");
    });

    // Blog Modal Close
    const blogModal = document.getElementById('blog-modal');
    document.getElementById('close-blog-modal').addEventListener('click', () => blogModal.classList.remove('show'));

    // Compare Modal Trigger
    const compareModal = document.getElementById('compare-modal');
    document.getElementById('open-compare-modal-btn').addEventListener('click', () => {
        renderCompareModal();
        compareModal.classList.add('show');
    });
    document.getElementById('close-compare-modal').addEventListener('click', () => compareModal.classList.remove('show'));
    document.getElementById('clear-compare-btn').addEventListener('click', () => {
        compareList = [];
        updateCompareTray();
        renderProperties(document.querySelector('.filter-btn.active').dataset.filter);
    });

    // Contact Form Submission
    const contactForm = document.getElementById('contact-form');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const submitBtn = document.getElementById('contact-submit-btn');
        const spinner = document.getElementById('contact-spinner');

        submitBtn.querySelector('.btn-text').style.display = 'none';
        spinner.style.display = 'inline-block';
        submitBtn.disabled = true;

        setTimeout(() => {
            submitBtn.querySelector('.btn-text').style.display = 'inline-block';
            spinner.style.display = 'none';
            submitBtn.disabled = false;
            contactForm.reset();
            showToast("Thank you! Your private consultation request has been sent.", "success");
        }, 1500);
    });

    // Back to Top Button
    document.getElementById('back-to-top').addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// 13. RENDER PROPERTY COMPARISON TABLE MODAL
function renderCompareModal() {
    const modalBody = document.getElementById('compare-modal-body');
    const props = compareList.map(id => PROPERTIES_DATA.find(p => p.id === id)).filter(Boolean);

    if (props.length === 0) {
        modalBody.innerHTML = '<p class="text-center">No properties selected for comparison.</p>';
        return;
    }

    modalBody.innerHTML = `
        <table class="compare-table">
            <thead>
                <tr>
                    <th>Feature</th>
                    ${props.map(p => `<th>${p.title}</th>`).join('')}
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td><strong>Price</strong></td>
                    ${props.map(p => `<td style="color:var(--secondary-gold); font-weight:700;">${formatPrice(p.priceHUF, p.isRent)}</td>`).join('')}
                </tr>
                <tr>
                    <td><strong>Address / Location</strong></td>
                    ${props.map(p => `<td>${p.address}</td>`).join('')}
                </tr>
                <tr>
                    <td><strong>Property Type</strong></td>
                    ${props.map(p => `<td>${p.type}</td>`).join('')}
                </tr>
                <tr>
                    <td><strong>Bedrooms</strong></td>
                    ${props.map(p => `<td>${p.beds} Beds</td>`).join('')}
                </tr>
                <tr>
                    <td><strong>Bathrooms</strong></td>
                    ${props.map(p => `<td>${p.baths} Baths</td>`).join('')}
                </tr>
                <tr>
                    <td><strong>Square Meters</strong></td>
                    ${props.map(p => `<td>${p.sqm} m²</td>`).join('')}
                </tr>
                <tr>
                    <td><strong>Price / m²</strong></td>
                    ${props.map(p => {
                        const pricePerM2 = Math.round(p.priceHUF / p.sqm);
                        return `<td><strong>${formatPrice(pricePerM2)} / m²</strong></td>`;
                    }).join('')}
                </tr>
            </tbody>
        </table>
    `;
}
