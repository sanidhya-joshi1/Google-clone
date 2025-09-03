// Google Clone - SUPERCHARGED JavaScript 🚀

// Global State Management
const AppState = {
    theme: localStorage.getItem('theme') || 'light',
    searchHistory: JSON.parse(localStorage.getItem('searchHistory') || '[]'),
    particles: [],
    currentCalculation: '0',
    calculatorMemory: 0,
    isCalculatorActive: false,
    currencyRates: {
        USD: 1,
        EUR: 0.85,
        INR: 83.12,
        GBP: 0.79,
        JPY: 149.50
    }
};

// Initialize everything when DOM is loaded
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
    
    // Initialize all components
    initializeApp();
});

function initializeApp() {
    // Initialize all components (theme already initialized above)
    initializeSearch();
    initializeParticles();
    initializeWidgets();
    initializeAppsMenu();
    initializeEasterEggs();
    initializePWA();
    
    console.log('🚀 Google Clone SUPERCHARGED - All systems online!');
}

// ========================================
// ✨ PARTICLES BACKGROUND
// ========================================
function initializeParticles() {
    const container = document.getElementById('particles-container');
    if (!container) return;

    const count = 30;
    for (let i = 0; i < count; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        const size = Math.random() * 6 + 2; // 2 - 8px
        p.style.width = `${size}px`;
        p.style.height = `${size}px`;
        p.style.left = `${Math.random() * 100}%`;
        p.style.top = `${Math.random() * 100}%`;
        p.style.animationDuration = `${15 + Math.random() * 15}s`;
        p.style.animationDelay = `${Math.random() * 10}s`;
        container.appendChild(p);
        AppState.particles.push(p);
    }
}

// ========================================
// 🧩 WIDGETS (Calculator, Weather, Currency)
// ========================================
function initializeWidgets() {
    // Close overlay on outside click
    const overlay = document.getElementById('widget-overlay');
    if (!overlay) return;
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            closeAllWidgets();
        }
    });

    // Calculator keyboard support
    document.addEventListener('keydown', (e) => {
        if (!AppState.isCalculatorActive) return;
        const key = e.key;
        if ((/^[0-9.]$/.test(key)) || ['+', '-', '*', '/'].includes(key)) {
            calcInput(key);
        } else if (key === 'Enter') {
            e.preventDefault();
            calculateResult();
        } else if (key === 'Escape') {
            closeWidget('calculator');
        } else if (key.toLowerCase() === 'c') {
            clearCalc();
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
    AppState.isCalculatorActive = false;
}

// Calculator
function showCalculator(seedExpression = '') {
    openOverlay();
    const w = document.getElementById('calculator-widget');
    if (!w) return;
    w.classList.remove('hidden');
    AppState.isCalculatorActive = true;
    if (seedExpression) {
        AppState.currentCalculation = seedExpression;
        updateCalcDisplay();
    }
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
    // Hide overlay if no widgets open
    const anyOpen = Array.from(document.querySelectorAll('.widget')).some(el => !el.classList.contains('hidden'));
    if (!anyOpen) closeOverlay();
    if (name === 'calculator') AppState.isCalculatorActive = false;
}

function calcInput(input) {
    if (input === '±') {
        if (AppState.currentCalculation.startsWith('-')) {
            AppState.currentCalculation = AppState.currentCalculation.slice(1);
        } else {
            AppState.currentCalculation = '-' + AppState.currentCalculation;
        }
    } else if (input === '%') {
        try {
            const value = eval(safeEvalExpr(AppState.currentCalculation)) / 100;
            AppState.currentCalculation = String(value);
        } catch {}
    } else {
        if (AppState.currentCalculation === '0' && /[0-9.]/.test(input)) {
            AppState.currentCalculation = input;
        } else if (AppState.currentCalculation === '0' && /[+\-*/]/.test(input)) {
            AppState.currentCalculation = '0' + input;
        } else {
            AppState.currentCalculation += input;
        }
    }
    updateCalcDisplay();
}

function clearCalc() {
    AppState.currentCalculation = '0';
    updateCalcDisplay();
}

function updateCalcDisplay() {
    const disp = document.getElementById('calc-display');
    if (disp) disp.textContent = AppState.currentCalculation;
}

function calculateResult() {
    try {
        const result = eval(safeEvalExpr(AppState.currentCalculation));
        AppState.currentCalculation = String(result);
        updateCalcDisplay();
    } catch (err) {
        AppState.currentCalculation = 'Error';
        updateCalcDisplay();
        setTimeout(() => { AppState.currentCalculation = '0'; updateCalcDisplay(); }, 1000);
    }
}

function safeEvalExpr(expr) {
    // Very basic sanitizer; still only for demo purposes
    return expr.replace(/[^0-9+\-*/(). ]/g, '');
}

// Weather (demo content)
function showWeather() {
    openOverlay();
    document.getElementById('weather-widget')?.classList.remove('hidden');
}

// Currency converter
function showCurrencyConverter() {
    openOverlay();
    document.getElementById('currency-widget')?.classList.remove('hidden');
    convertCurrency();
}

function convertCurrency() {
    const amount = parseFloat(document.getElementById('amount-input')?.value || '0');
    const from = document.getElementById('from-currency')?.value || 'INR';
    const to = document.getElementById('to-currency')?.value || 'USD';
    const fromRate = AppState.currencyRates[from] || 1;
    const toRate = AppState.currencyRates[to] || 1;
    const usdAmount = amount / fromRate; // normalize to USD
    const converted = usdAmount * toRate;
    const out = document.getElementById('converted-amount');
    if (out) out.textContent = converted.toFixed(2);
}

// ========================================
// 3x3 Apps Menu
// ========================================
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

// ========================================
// 🧨 Easter Eggs (Konami, Seasonal snow)
// ========================================
function initializeEasterEggs() {
    // Existing Konami handler remains below
    // Seasonal: add a few snowflakes in December/January
    const month = new Date().getMonth();
    if (month === 11 || month === 0) {
        for (let i = 0; i < 20; i++) {
            const s = document.createElement('div');
            s.className = 'snowflake';
            s.textContent = '❄';
            s.style.left = `${Math.random() * 100}%`;
            s.style.animationDuration = `${5 + Math.random() * 10}s`;
            s.style.animationDelay = `${Math.random() * 10}s`;
            s.style.fontSize = `${12 + Math.random() * 16}px`;
            document.body.appendChild(s);
        }
    }
}

// ========================================
// 📦 PWA
// ========================================
function initializePWA() {
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('service-worker.js').catch(console.error);
    }
}

// Theme initialization removed (using simplified version above)

// ========================================
// 🔍 ENHANCED SEARCH SYSTEM
// ========================================
function initializeSearch() {
    const searchInput = document.querySelector('.search-input');
    const searchForm = document.querySelector('.search-form');
    const voiceSearchBtn = document.querySelector('.voice-search');
    const cameraSearchBtn = document.querySelector('.camera-search');
    const searchBox = document.querySelector('.search-box');

    // Enhanced search suggestions with categories
    const allSuggestions = [
        'weather today', 'youtube', 'facebook', 'google translate', 'gmail',
        'netflix', 'amazon', 'instagram', 'twitter', 'wikipedia',
        'calculator', 'currency converter', 'timer', 'stopwatch', 'color picker',
        'news today', 'stock market', 'crypto prices', 'weather forecast',
        '2+2', '10*5', 'sqrt(16)', 'sin(90)', 'log(10)', 'pi', 'e', '1+1'
    ];
    
    // Combine with search history
    const getAllSuggestions = (query) => {
        const historySuggestions = AppState.searchHistory.filter(item => 
            item.toLowerCase().includes(query.toLowerCase())
        );
        const defaultSuggestions = allSuggestions.filter(item => 
            item.toLowerCase().includes(query.toLowerCase())
        );
        return [...new Set([...historySuggestions, ...defaultSuggestions])].slice(0, 8);
    };
    
    // Detect special queries
    const detectSpecialQuery = (query) => {
        const lowerQuery = query.toLowerCase();
        
        // Math expressions
        if (/^[\d\+\-\*\/\(\)\s\.,]+$/.test(query) && /[\+\-\*\/]/.test(query)) {
            return 'calculator';
        }
        
        // Weather queries
        if (lowerQuery.includes('weather')) {
            return 'weather';
        }
        
        // Currency conversion
        if (lowerQuery.includes('currency') || lowerQuery.includes('convert') || 
            /\d+\s*(usd|eur|inr|gbp|jpy)\s*to\s*(usd|eur|inr|gbp|jpy)/i.test(lowerQuery)) {
            return 'currency';
        }
        
        return null;
    };

    // Create suggestions dropdown
    function createSuggestionsDropdown() {
        const dropdown = document.createElement('div');
        dropdown.className = 'search-suggestions';
        dropdown.id = 'search-suggestions';
        searchBox.appendChild(dropdown);
        return dropdown;
    }

    const suggestionsDropdown = createSuggestionsDropdown();

    // Show search suggestions
    function showSuggestions(query) {
        if (!query) {
            suggestionsDropdown.style.display = 'none';
            return;
        }

        // Get combined suggestions from history and defaults
        const filteredSuggestions = getAllSuggestions(query);

        if (filteredSuggestions.length === 0) {
            suggestionsDropdown.style.display = 'none';
            return;
        }

        // Check for special query
        const specialType = detectSpecialQuery(query);

        suggestionsDropdown.innerHTML = '';
        
        // Add special widget suggestion if detected
        if (specialType) {
            const specialItem = document.createElement('div');
            specialItem.className = 'suggestion-item special-item';
            
            switch(specialType) {
                case 'calculator':
                    specialItem.innerHTML = `<span class="special-icon">🔢</span> Calculate: <strong>${query}</strong>`;
                    specialItem.addEventListener('click', () => showCalculator(query));
                    break;
                    
                case 'weather':
                    specialItem.innerHTML = `<span class="special-icon">🌤️</span> Weather information`;
                    specialItem.addEventListener('click', () => showWeather());
                    break;
                    
                case 'currency':
                    specialItem.innerHTML = `<span class="special-icon">💱</span> Currency converter`;
                    specialItem.addEventListener('click', () => showCurrencyConverter());
                    break;
            }
            
            suggestionsDropdown.appendChild(specialItem);
        }
        
        // Add regular suggestions
        filteredSuggestions.forEach(suggestion => {
            const item = document.createElement('div');
            item.className = 'suggestion-item';
            
            // Highlight history items
            if (AppState.searchHistory.includes(suggestion)) {
                item.innerHTML = `<span class="history-icon">⏱️</span> ${suggestion}`;
            } else {
                item.innerHTML = `<span class="search-suggestion-icon">🔍</span> ${suggestion}`;
            }
            
            item.addEventListener('click', function() {
                searchInput.value = suggestion;
                suggestionsDropdown.style.display = 'none';
                
                // Save to history
                if (!AppState.searchHistory.includes(suggestion)) {
                    AppState.searchHistory.unshift(suggestion);
                    if (AppState.searchHistory.length > 20) {
                        AppState.searchHistory.pop();
                    }
                    localStorage.setItem('searchHistory', JSON.stringify(AppState.searchHistory));
                }
                
                performSearch(suggestion);
            });
            suggestionsDropdown.appendChild(item);
        });

        suggestionsDropdown.style.display = 'block';
    }

    // Hide suggestions when clicking outside
    document.addEventListener('click', function(event) {
        if (!searchBox.contains(event.target)) {
            suggestionsDropdown.style.display = 'none';
        }
    });

    // Search input event listeners
    searchInput.addEventListener('input', function(e) {
        const query = e.target.value.trim();
        showSuggestions(query);
    });

    searchInput.addEventListener('focus', function(e) {
        const query = e.target.value.trim();
        if (query) {
            showSuggestions(query);
        }
    });

    // Handle keyboard navigation in suggestions
    let selectedSuggestion = -1;

    searchInput.addEventListener('keydown', function(e) {
        const suggestionItems = suggestionsDropdown.querySelectorAll('.suggestion-item');
        
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            selectedSuggestion = Math.min(selectedSuggestion + 1, suggestionItems.length - 1);
            updateSelectedSuggestion(suggestionItems);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            selectedSuggestion = Math.max(selectedSuggestion - 1, -1);
            updateSelectedSuggestion(suggestionItems);
        } else if (e.key === 'Enter') {
            if (selectedSuggestion >= 0 && suggestionItems[selectedSuggestion]) {
                e.preventDefault();
                const selectedText = suggestionItems[selectedSuggestion].textContent;
                searchInput.value = selectedText;
                suggestionsDropdown.style.display = 'none';
                performSearch(selectedText);
            }
        } else if (e.key === 'Escape') {
            suggestionsDropdown.style.display = 'none';
            selectedSuggestion = -1;
        }
    });

    function updateSelectedSuggestion(items) {
        items.forEach((item, index) => {
            if (index === selectedSuggestion) {
                item.style.backgroundColor = '#f8f9fa';
            } else {
                item.style.backgroundColor = '';
            }
        });
    }

    // Handle form submission
    searchForm.addEventListener('submit', function(e) {
        const query = searchInput.value.trim();
        if (query) {
            // Let the form submit naturally to Google search
            return true;
        } else {
            e.preventDefault();
            searchInput.focus();
        }
    });

    // Voice search button
    voiceSearchBtn.addEventListener('click', function() {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            const recognition = new SpeechRecognition();
            
            recognition.continuous = false;
            recognition.interimResults = false;
            recognition.lang = 'en-US';

            recognition.start();

            recognition.onstart = function() {
                voiceSearchBtn.style.backgroundColor = '#ea4335';
                voiceSearchBtn.style.color = 'white';
                voiceSearchBtn.title = 'Listening...';
            };

            recognition.onresult = function(event) {
                const transcript = event.results[0][0].transcript;
                searchInput.value = transcript;
                suggestionsDropdown.style.display = 'none';
                performSearch(transcript);
            };

            recognition.onerror = function(event) {
                console.error('Speech recognition error:', event.error);
                alert('Voice search not available or permission denied.');
            };

            recognition.onend = function() {
                voiceSearchBtn.style.backgroundColor = '';
                voiceSearchBtn.style.color = '';
                voiceSearchBtn.title = 'Search by voice';
            };
        } else {
            alert('Voice search is not supported in this browser.');
        }
    });

    // Camera search button (placeholder)
    cameraSearchBtn.addEventListener('click', function() {
        alert('Visual search feature would be implemented here. This would typically open camera or file upload for image search.');
    });

    // Perform search function
    function performSearch(query) {
        if (query.trim()) {
            // Redirect to Google search
            window.location.href = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
        }
    }

    // Add some visual feedback to buttons
    const buttons = document.querySelectorAll('.search-btn, .lucky-btn');
    buttons.forEach(button => {
        button.addEventListener('mousedown', function() {
            this.style.transform = 'scale(0.98)';
        });
        
        button.addEventListener('mouseup', function() {
            this.style.transform = 'scale(1)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

    // Add hover effects to interactive elements
    const interactiveElements = document.querySelectorAll('.apps-menu, .sign-in-btn, .voice-search, .camera-search');
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

    // Focus the search input when the page loads
    searchInput.focus();
});

// I'm Feeling Lucky function
function feelingLucky() {
    const searchInput = document.querySelector('.search-input');
    const query = searchInput.value.trim();
    
    if (query) {
        // Redirect to the first Google search result (I'm Feeling Lucky)
        window.location.href = `https://www.google.com/search?q=${encodeURIComponent(query)}&btnI=1`;
    } else {
        // If no query, redirect to Google Doodles page or a random interesting site
        const interestingUrls = [
            'https://www.google.com/doodles',
            'https://www.wikipedia.org/wiki/Special:Random',
            'https://www.youtube.com',
            'https://www.reddit.com/r/random',
            'https://www.google.com/maps'
        ];
        const randomUrl = interestingUrls[Math.floor(Math.random() * interestingUrls.length)];
        window.location.href = randomUrl;
    }
}

// Add some Easter eggs
document.addEventListener('keydown', function(e) {
    // Konami code: ↑↑↓↓←→←→BA
    const konamiCode = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];
    let konamiIndex = 0;
    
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

// Simple search analytics (placeholder)
function trackSearch(query) {
    console.log('Search performed:', query);
    // In a real application, this would send analytics data
}
