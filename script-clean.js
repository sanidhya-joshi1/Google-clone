// Google Clone - SUPERCHARGED JavaScript 🚀

// Simple dark mode toggle function
function toggleDarkMode() {
    const body = document.body;
    const currentTheme = body.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    const sunIcon = document.querySelector('.sun-icon');
    const moonIcon = document.querySelector('.moon-icon');
    
    if (newTheme === 'dark') {
        sunIcon?.classList.add('hidden');
        moonIcon?.classList.remove('hidden');
    } else {
        sunIcon?.classList.remove('hidden');
        moonIcon?.classList.add('hidden');
    }
}

document.addEventListener('DOMContentLoaded', function() {
    // Set initial theme
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.body.setAttribute('data-theme', savedTheme);
    
    // Update icons based on saved theme
    const sunIcon = document.querySelector('.sun-icon');
    const moonIcon = document.querySelector('.moon-icon');
    if (savedTheme === 'dark') {
        sunIcon?.classList.add('hidden');
        moonIcon?.classList.remove('hidden');
    }
    
    // Add click event to theme toggle
    const themeToggle = document.querySelector('.theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleDarkMode);
    }
    
    // Initialize particles
    createParticles();
    
    // Initialize widgets
    initializeWidgets();
    
    // Initialize apps menu
    initializeAppsMenu();
    
    // Initialize search
    initializeSearch();
    
    console.log('🚀 Google Clone SUPERCHARGED - All systems online!');
});

// Create particles background
function createParticles() {
    const container = document.getElementById('particles-container');
    if (!container) return;

    const count = 30;
    for (let i = 0; i < count; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        const size = Math.random() * 6 + 2;
        p.style.width = `${size}px`;
        p.style.height = `${size}px`;
        p.style.left = `${Math.random() * 100}%`;
        p.style.top = `${Math.random() * 100}%`;
        p.style.animationDuration = `${15 + Math.random() * 15}s`;
        p.style.animationDelay = `${Math.random() * 10}s`;
        container.appendChild(p);
    }
}

// Widget functions
function initializeWidgets() {
    const overlay = document.getElementById('widget-overlay');
    if (!overlay) return;
    
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            closeAllWidgets();
        }
    });
}

function openOverlay() {
    document.getElementById('widget-overlay')?.classList.remove('hidden');
}

function closeOverlay() {
    document.getElementById('widget-overlay')?.classList.add('hidden');
}

function closeAllWidgets() {
    document.querySelectorAll('.widget').forEach(w => w.classList.add('hidden'));
    closeOverlay();
}

function showCalculator(seedExpression = '') {
    openOverlay();
    const w = document.getElementById('calculator-widget');
    if (!w) return;
    w.classList.remove('hidden');
    if (seedExpression) {
        document.getElementById('calc-display').textContent = seedExpression;
    }
}

function showWeather() {
    openOverlay();
    document.getElementById('weather-widget')?.classList.remove('hidden');
}

function showCurrencyConverter() {
    openOverlay();
    document.getElementById('currency-widget')?.classList.remove('hidden');
}

function closeWidget(name) {
    const map = {
        calculator: 'calculator-widget',
        weather: 'weather-widget',
        currency: 'currency-widget',
    };
    const id = map[name];
    if (!id) return;
    document.getElementById(id)?.classList.add('hidden');
    const anyOpen = Array.from(document.querySelectorAll('.widget')).some(el => !el.classList.contains('hidden'));
    if (!anyOpen) closeOverlay();
}

// Calculator functions
function calcInput(input) {
    const display = document.getElementById('calc-display');
    if (!display) return;
    
    let current = display.textContent;
    if (current === '0' && /[0-9.]/.test(input)) {
        display.textContent = input;
    } else {
        display.textContent = current + input;
    }
}

function clearCalc() {
    const display = document.getElementById('calc-display');
    if (display) display.textContent = '0';
}

function calculateResult() {
    const display = document.getElementById('calc-display');
    if (!display) return;
    
    try {
        const result = eval(display.textContent);
        display.textContent = String(result);
    } catch (err) {
        display.textContent = 'Error';
        setTimeout(() => { display.textContent = '0'; }, 1000);
    }
}

// Currency converter
function convertCurrency() {
    const amount = parseFloat(document.getElementById('amount-input')?.value || '1');
    const from = document.getElementById('from-currency')?.value || 'INR';
    const to = document.getElementById('to-currency')?.value || 'USD';
    
    const rates = { USD: 1, EUR: 0.85, INR: 83.12, GBP: 0.79, JPY: 149.50 };
    const converted = (amount / rates[from]) * rates[to];
    
    const output = document.getElementById('converted-amount');
    if (output) output.textContent = converted.toFixed(2);
}

// Apps Menu
function initializeAppsMenu() {
    const trigger = document.querySelector('.apps-menu-container .apps-menu');
    const dropdown = document.querySelector('.apps-menu-container .apps-dropdown');
    if (!trigger || !dropdown) return;

    let open = false;

    const close = () => {
        dropdown.classList.add('hidden');
        open = false;
        document.removeEventListener('click', onDocClick);
    };

    const onDocClick = (e) => {
        if (!dropdown.contains(e.target) && !trigger.contains(e.target)) {
            close();
        }
    };

    trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        open = !open;
        dropdown.classList.toggle('hidden', !open);
        if (open) {
            setTimeout(() => document.addEventListener('click', onDocClick), 0);
        } else {
            document.removeEventListener('click', onDocClick);
        }
    });
}

// Enhanced Search System
function initializeSearch() {
    const searchInput = document.querySelector('.search-input');
    const searchForm = document.querySelector('.search-form');
    const voiceSearchBtn = document.querySelector('.voice-search');
    const cameraSearchBtn = document.querySelector('.camera-search');
    const searchBox = document.querySelector('.search-box');

    if (!searchInput || !searchBox) return;

    // Create suggestions dropdown
    const suggestionsDropdown = document.createElement('div');
    suggestionsDropdown.className = 'search-suggestions';
    suggestionsDropdown.id = 'search-suggestions';
    searchBox.appendChild(suggestionsDropdown);

    const suggestions = [
        'weather today', 'youtube', 'facebook', 'google translate', 'gmail',
        'netflix', 'amazon', 'instagram', 'twitter', 'wikipedia',
        'calculator', 'currency converter', 'news today', 'stock market'
    ];

    function showSuggestions(query) {
        if (!query) {
            suggestionsDropdown.style.display = 'none';
            return;
        }

        const filtered = suggestions.filter(s => s.toLowerCase().includes(query.toLowerCase())).slice(0, 6);
        
        if (filtered.length === 0) {
            suggestionsDropdown.style.display = 'none';
            return;
        }

        suggestionsDropdown.innerHTML = '';
        
        // Check for special queries
        if (/^[\d\+\-\*\/\(\)\s\.,]+$/.test(query) && /[\+\-\*\/]/.test(query)) {
            const calcItem = document.createElement('div');
            calcItem.className = 'suggestion-item';
            calcItem.innerHTML = `🔢 Calculate: <strong>${query}</strong>`;
            calcItem.addEventListener('click', () => showCalculator(query));
            suggestionsDropdown.appendChild(calcItem);
        }
        
        if (query.toLowerCase().includes('weather')) {
            const weatherItem = document.createElement('div');
            weatherItem.className = 'suggestion-item';
            weatherItem.innerHTML = '🌤️ Weather information';
            weatherItem.addEventListener('click', () => showWeather());
            suggestionsDropdown.appendChild(weatherItem);
        }
        
        if (query.toLowerCase().includes('currency')) {
            const currencyItem = document.createElement('div');
            currencyItem.className = 'suggestion-item';
            currencyItem.innerHTML = '💱 Currency converter';
            currencyItem.addEventListener('click', () => showCurrencyConverter());
            suggestionsDropdown.appendChild(currencyItem);
        }

        filtered.forEach(suggestion => {
            const item = document.createElement('div');
            item.className = 'suggestion-item';
            item.innerHTML = `🔍 ${suggestion}`;
            item.addEventListener('click', function() {
                searchInput.value = suggestion;
                suggestionsDropdown.style.display = 'none';
            });
            suggestionsDropdown.appendChild(item);
        });

        suggestionsDropdown.style.display = 'block';
    }

    searchInput.addEventListener('input', function(e) {
        showSuggestions(e.target.value.trim());
    });

    // Hide suggestions when clicking outside
    document.addEventListener('click', function(event) {
        if (!searchBox.contains(event.target)) {
            suggestionsDropdown.style.display = 'none';
        }
    });

    // Voice search
    if (voiceSearchBtn) {
        voiceSearchBtn.addEventListener('click', function() {
            if ('webkitSpeechRecognition' in window) {
                const recognition = new webkitSpeechRecognition();
                recognition.continuous = false;
                recognition.interimResults = false;
                recognition.lang = 'en-US';

                recognition.start();

                recognition.onstart = function() {
                    voiceSearchBtn.style.backgroundColor = '#ea4335';
                    voiceSearchBtn.style.color = 'white';
                };

                recognition.onresult = function(event) {
                    const transcript = event.results[0][0].transcript;
                    searchInput.value = transcript;
                };

                recognition.onend = function() {
                    voiceSearchBtn.style.backgroundColor = '';
                    voiceSearchBtn.style.color = '';
                };
            } else {
                alert('Voice search not supported in this browser.');
            }
        });
    }

    // Camera search placeholder
    if (cameraSearchBtn) {
        cameraSearchBtn.addEventListener('click', function() {
            alert('Visual search feature - would open camera/file upload for image search.');
        });
    }

    // Focus search input
    searchInput.focus();
}

// I'm Feeling Lucky function
function feelingLucky() {
    const searchInput = document.querySelector('.search-input');
    const query = searchInput?.value.trim();
    
    if (query) {
        window.location.href = `https://www.google.com/search?q=${encodeURIComponent(query)}&btnI=1`;
    } else {
        const urls = [
            'https://www.google.com/doodles',
            'https://www.wikipedia.org/wiki/Special:Random',
            'https://www.youtube.com'
        ];
        window.location.href = urls[Math.floor(Math.random() * urls.length)];
    }
}

// Konami code easter egg
let konamiIndex = 0;
const konamiCode = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];

document.addEventListener('keydown', function(e) {
    if (e.keyCode === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
            document.body.style.transform = 'rotate(360deg)';
            document.body.style.transition = 'transform 2s ease';
            setTimeout(() => {
                document.body.style.transform = '';
                document.body.style.transition = '';
            }, 2000);
            konamiIndex = 0;
        }
    } else {
        konamiIndex = 0;
    }
});
