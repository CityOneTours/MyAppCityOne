function toggleMenu() {
    const nav = document.getElementById("navLinks");
    nav.classList.toggle("active");
}
const scrollContainer = document.getElementById('scrollContainer');

const counters = document.querySelectorAll('.stat-number');
let hasCounted = false;

// All countries, in alphabetical order, with the page each one opens
const countries = [
    { name: "Albania", href: "visa-countries-list/albania-countrie-visa.html" },
    { name: "Armenia", href: "visa-countries-list/armenia-countrie-visa.html" },
    { name: "Australia", href: "visa-countries-list/australia-countrie-visa.html" },
    { name: "Austria", href: "visa-countries-list/austria-countrie-visa.html" },
    { name: "Azerbaijan", href: "visa-countries-list/azerbaijan-countrie-visa.html" },
    { name: "Bahrain", href: "visa-countries-list/bahrain-countrie-visa.html" },
    { name: "Belgium", href: "visa-countries-list/belgium-countrie-visa.html" },
    { name: "Bosnia", href: "visa-countries-list/bosnia-countrie-visa.html" },
    { name: "Brazil", href: "visa-countries-list/brazil-countrie-visa.html" },
    { name: "Bulgaria", href: "visa-countries-list/bulgaria-countrie-visa.html" },
    { name: "Burkina Faso", href: "visa-countries-list/burkina-faso-countrie-visa.html" },
    { name: "Cambodia", href: "visa-countries-list/cambodia-countrie-visa.html" },
    { name: "Canada", href: "visa-countries-list/canada-countrie-visa.html" },
    { name: "Chile", href: "visa-countries-list/chile-countrie-visa.html" },
    { name: "China", href: "visa-countries-list/china-countrie-visa.html" },
    { name: "Colombia", href: "visa-countries-list/colombia-countrie-visa.html" },
    { name: "Croatia", href: "visa-countries-list/croatia-countrie-visa.html" },
    { name: "Cuba", href: "visa-countries-list/cuba-countrie-visa.html" },
    { name: "Cyprus", href: "visa-countries-list/cyprus-countrie-visa.html" },
    { name: "Czech Republic", href: "visa-countries-list/czech-republic-countrie-visa.html" },
    { name: "Denmark", href: "visa-countries-list/denmark-countrie-visa.html" },
    { name: "Egypt", href: "visa-countries-list/egypt-countrie-visa.html" },
    { name: "Estonia", href: "visa-countries-list/estonia-countrie-visa.html" },
    { name: "Ethiopia", href: "visa-countries-list/ethiopia-countrie-visa.html" },
    { name: "Finland", href: "visa-countries-list/finland-countrie-visa.html" },
    { name: "France", href: "visa-countries-list/france-countrie-visa.html" },
    { name: "Georgia", href: "visa-countries-list/georgia-countries-visa.html" },
    { name: "Germany", href: "visa-countries-list/germany-countrie-visa.html" },
    { name: "Greece", href: "visa-countries-list/greece-countrie-visa.html" },
    { name: "Hong Kong", href: "visa-countries-list/hong-kong-countrie-visa.html" },
    { name: "Hungary", href: "visa-countries-list/hungary-countrie-visa.html" },
    { name: "Iceland", href: "visa-countries-list/iceland-countrie-visa.html" },
    { name: "India", href: "visa-countries-list/india-countrie-visa.html" },
    { name: "Indonesia", href: "visa-countries-list/indonesia-countrie-visa.html" },
    { name: "Ireland", href: "visa-countries-list/ireland-countrie-visa.html" },
    { name: "Israel", href: "visa-countries-list/israel-countrie-visa.html" },
    { name: "Italy", href: "visa-countries-list/italy-countrie-visa.html" },
    { name: "Japan", href: "visa-countries-list/japan-countrie-visa.html" },
    { name: "Jordan", href: "visa-countries-list/jordan-countrie-visa.html" },
    { name: "Kenya", href: "visa-countries-list/kenya-countrie-visa.html" },
    { name: "Kuwait", href: "visa-countries-list/kuwait-countrie-visa.html" },
    { name: "Laos", href: "visa-countries-list/laos-countrie-visa.html" },
    { name: "Latvia", href: "visa-countries-list/latvia-countrie-visa.html" },
    { name: "Lebanon", href: "visa-countries-list/lebanon-countrie-visa.html" },
    { name: "Lithuania", href: "visa-countries-list/lithuania-countrie-visa.html" },
    { name: "Luxembourg", href: "visa-countries-list/luxembourg-countrie-visa.html" },
    { name: "Malaysia", href: "visa-countries-list/malaysia-countrie-visa.html" },
    { name: "Malta", href: "visa-countries-list/malta-countrie-visa.html" },
    { name: "Mexico", href: "visa-countries-list/mexico-countrie-visa.html" },
    { name: "Moldova", href: "visa-countries-list/moldova-countrie-visa.html" },
    { name: "Montenegro", href: "visa-countries-list/montenegro-countrie-visa.html" },
    { name: "Morocco", href: "visa-countries-list/morocco-countrie-visa.html" },
    { name: "Mozambique", href: "visa-countries-list/mozambique-countrie-visa.html" },
    { name: "Nepal", href: "visa-countries-list/nepal-countrie-visa.html" },
    { name: "Netherlands", href: "visa-countries-list/netherlands-countrie-visa.html" },
    { name: "New Zealand", href: "visa-countries-list/new-zealand-countrie-visa.html" },
    { name: "Nigeria", href: "visa-countries-list/nigeria-countrie-visa.html" },
    { name: "Norway", href: "visa-countries-list/norway-countrie-visa.html" },
    { name: "Oman", href: "visa-countries-list/oman-countrie-visa.html" },
    { name: "Pakistan", href: "visa-countries-list/pakistan-countrie-visa.html" },
    { name: "Papua New Guinea", href: "visa-countries-list/papua-new-guinea-countrie-visa.html" },
    { name: "Philippines", href: "visa-countries-list/philippines-countrie-visa.html" },
    { name: "Poland", href: "visa-countries-list/poland-countrie-visa.html" },
    { name: "Portugal", href: "visa-countries-list/portugal-countrie-visa.html" },
    { name: "Qatar", href: "visa-countries-list/qatar-countrie-visa.html" },
    { name: "Russia", href: "visa-countries-list/russia-countrie-visa.html" },
    { name: "Saudi Arabia", href: "visa-countries-list/saudi-arabia-countrie-visa.html" },
    { name: "Seychelles", href: "visa-countries-list/seychelles-countries-visa.html" },
    { name: "Singapore", href: "visa-countries-list/singapore-countrie-visa.html" },
    { name: "Slovakia", href: "visa-countries-list/slovakia-countrie-visa.html" },
    { name: "South Africa", href: "visa-countries-list/south-africa-countrie-visa.html" },
    { name: "Spain", href: "visa-countries-list/spain-countrie-visa.html" },
    { name: "Sri Lanka", href: "visa-countries-list/srilanka-countrie-visa.html" },
    { name: "Suriname", href: "visa-countries-list/suriname-countrie-visa.html" },
    { name: "Sweden", href: "visa-countries-list/sweden-countrie-visa.html" },
    { name: "Switzerland", href: "visa-countries-list/switzerland-countrie-visa.html" },
    { name: "Taiwan", href: "visa-countries-list/taiwan-countrie-visa.html" },
    { name: "Tajikistan", href: "visa-countries-list/tajikistan-countrie-visa.html" },
    { name: "Tanzania", href: "visa-countries-list/tanzania-countries-visa.htm" },
    { name: "Thailand", href: "visa-countries-list/thailand-countrie-visa.html" },
    { name: "Togo", href: "visa-countries-list/togo-countrie-visa.html" },
    { name: "Tunisia", href: "visa-countries-list/tunisia-countrie-visa.html" },
    { name: "Turkey", href: "visa-countries-list/turkey-countrie-visa.html" },
    { name: "Uganda", href: "visa-countries-list/uganda-countrie-visa.html" },
    { name: "Ukraine", href: "visa-countries-list/ukraine-countrie-visa.html" },
    { name: "United Arab Emirates", href: "visa-countries-list/uae-visa.html", aliases: ["uae","dubai"] },
    { name: "United Kingdom", href: "visa-countries-list/united-kingdom-countrie-visa.html", aliases: ["uk","england","britain"] },
    { name: "United States of America", href: "visa-countries-list/usa-countrie-visa.html", aliases: ["usa","us","america"] },
    { name: "Uzbekistan", href: "visa-countries-list/uzbekistan-countrie-visa.html" },
    { name: "Vietnam", href: "visa-countries-list/vietnam-countrie-visa.html" },
    { name: "Zambia", href: "visa-countries-list/zambia-countrie-visa.html" },
    { name: "Zimbabwe", href: "visa-countries-list/zimbabwe-countrie-visa.html" },
];

const searchInput = document.getElementById('countrySearch');
const dropdown = document.getElementById('dropdown');
const searchButton = document.getElementById('searchButton');

// Countries whose name (or short name like UAE / UK) matches the text
function findCountries(query) {
    const q = query.trim().toLowerCase();
    if (!q) return countries;
    const terms = (c) => [c.name.toLowerCase(), ...(c.aliases || [])];
    // exact name or short name first, then names starting with the text, then the rest
    const rank = (c) => terms(c).includes(q) ? 0 : terms(c).some(t => t.startsWith(q)) ? 1 : 2;
    return countries
        .filter(c => terms(c).some(t => t.includes(q)))
        .sort((a, b) => rank(a) - rank(b));
}

// Function to populate dropdown
function populateDropdown(filteredCountries) {
    dropdown.innerHTML = '';
    filteredCountries.forEach(country => {
        const item = document.createElement('div');
        item.className = 'dropdown-item';
        item.textContent = country.name;
        item.addEventListener('click', () => navigateToVisaPage(country));
        dropdown.appendChild(item);
    });
}

// Function to navigate to visa page
function navigateToVisaPage(country) {
    window.location.href = country.href;

    dropdown.classList.remove('active');
    searchInput.value = '';
}

// Event listeners
searchInput.addEventListener('focus', () => {
    populateDropdown(countries);
    dropdown.classList.add('active');
});

searchInput.addEventListener('input', (e) => {
    populateDropdown(findCountries(e.target.value));
    dropdown.classList.add('active');
});

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-container')) {
        dropdown.classList.remove('active');
    }
});

// Search button functionality
searchButton.addEventListener('click', () => {
    const query = searchInput.value.trim();
    if (query) {
        const matches = findCountries(query);
        // An exact name wins, otherwise open the best match
        const matchedCountry = matches.find(c => c.name.toLowerCase() === query.toLowerCase()) || matches[0];
        if (matchedCountry) {
            navigateToVisaPage(matchedCountry);
        } else {
            alert('Country not found. Please select from the dropdown.');
        }
    }
});

// Enter key functionality
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchButton.click();
    }
});

// Popular destination clicks
document.querySelectorAll('.suggestion-item').forEach(item => {
    item.addEventListener('click', () => {
        const name = (item.getAttribute('data-country') || item.textContent.split('/')[0]).trim().toLowerCase();
        const country = countries.find(c => c.name.toLowerCase() === name);
        if (country) navigateToVisaPage(country);
    });
});

// Voice search functionality (basic implementation)
document.querySelector('.voice-btn').addEventListener('click', () => {
    if ('webkitSpeechRecognition' in window) {
        const recognition = new webkitSpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            searchInput.value = transcript;
            searchInput.dispatchEvent(new Event('input'));
        };

        recognition.onerror = () => {
            alert('Speech recognition error. Please try again.');
        };

        recognition.start();
    } else {
        alert('Speech recognition not supported in this browser.');
    }
});

// Not required for static cards, only for dynamic rendering
const visaData = [
    { country: 'Dubai', flag: 'ae', price: 240 },
    { country: 'China', flag: 'cn', price: 210 },
    { country: 'Bulgaria', flag: 'bg', price: 200 },
    { country: 'Thailand', flag: 'th', price: 210 },
    { country: 'Australia', flag: 'au', price: 220 }
];

// Trigger animation on scroll into view
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top <= (window.innerHeight || document.documentElement.clientHeight)
    );
}

function checkScroll() {
    const section = document.getElementById('statsSection');
    if (!section) return; // this page has no stats section
    if (isInViewport(section)) {
        animateCounters();
        window.removeEventListener('scroll', checkScroll);
    }
}

window.addEventListener('scroll', checkScroll);
window.addEventListener('load', checkScroll);

const track = document.getElementById('testimonialTrack');
const cardCount = 9;
const visibleCards = 3;
let index = 0;

function slideCards() {
    const cardWidth = track.querySelector('.testimonial-card').offsetWidth;
    index = (index + 1) % (Math.ceil(cardCount / visibleCards));
    track.style.transform = `translateX(-${index * cardWidth * visibleCards}px)`;
}

setInterval(slideCards, 4000);

(function () {
    const track = document.getElementById('testimonialTrack');
    const dots = document.querySelectorAll('.testimonial-dot');
    const totalSlides = 3; // 9 reviews / 3 per view
    let index = 0;

    function updateSlider() {
        const cardWidth = track.querySelector('.testimonial-card').offsetWidth;
        track.style.transform = `translateX(-${index * cardWidth * 3}px)`;
        dots.forEach(dot => dot.classList.remove('active'));
        dots[index].classList.add('active');
    }

    function autoSlide() {
        index = (index + 1) % totalSlides;
        updateSlider();
    }

    setInterval(autoSlide, 4000);

    dots.forEach((dot, idx) => {
        dot.addEventListener('click', () => {
            index = idx;
            updateSlider();
        });
    });
})();

const backToTop = document.getElementById("backToTop");

// Show button when scrolling down
window.addEventListener("scroll", () => {
    if (window.scrollY > 200) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
});

// Smooth scroll to top
backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

document.querySelector(".help-btn").addEventListener("click", function () {
  document.querySelector(".help-container").classList.toggle("active");
});

const modal = document.getElementById('enquiryModal');
const btn = document.getElementById('enquiryBtn');
const close = document.querySelector('.close');

// This page links to the contact page instead of using the popup button
if (btn) btn.onclick = () => modal.style.display = 'flex';
close.onclick = () => modal.style.display = 'none';
window.onclick = (e) => { if (e.target === modal) modal.style.display = 'none'; };