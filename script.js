// Constants & Mappings
const patches = {
    script: { 'B':'\u212c', 'E':'\u2130', 'F':'\u2131', 'H':'\u210b', 'I':'\u2110', 'L':'\u2112', 'M':'\u2133', 'R':'\u211b', 'e':'\u212f', 'g':'\u210a', 'o':'\u2134' },
    italic: { 'h':'\u210e', 'H':'\u210b', 'I':'\u2110', 'L':'\u2112', 'R':'\u211b', 'C':'\u212d', 'E':'\u2130', 'F':'\u2131', 'M':'\u2133', 'g':'\u210a', 'e':'\u212f', 'o':'\u2134' },
    fraktur: { 'C':'\u212d', 'H':'\u210c', 'I':'\u2111', 'R':'\u211c', 'Z':'\u2128' },
    doubleStruck: { 'C':'\u2102', 'H':'\u210d', 'N':'\u2115', 'P':'\u2119', 'Q':'\u211a', 'R':'\u211d', 'Z':'\u2124' }
};

const arabicMap = {'a':'ค','b':'๒','c':'ς','d':'๔','e':'є','f':'Ŧ','g':'ﻮ','h':'ђ','i':'เ','j':'ן','k':'к','l':'l','m':'๓','n':'ภ','o':'๏','p':'ק','q':'ợ','r':'г','s':'ร','t':'t','u':'ย','v':'ש','w':'ฬ','x':'א','y':'ץ','z':'z'};
const smallCapsMap = {'a':'ᴀ','b':'ʙ','c':'ᴄ','d':'ᴅ','e':'ᴇ','f':'ꜰ','g':'ɢ','h':'ʜ','i':'ɪ','j':'ᴊ','k':'ᴋ','l':'ʟ','m':'ᴍ','n':'ɴ','o':'ᴏ','p':'ᴘ','q':'ǫ','r':'ʀ','s':'s','t':'ᴛ','u':'ᴜ','v':'ᴠ','w':'ᴡ','x':'x','y':'ʏ','z':'ᴢ'};
const l33tMap = {'a':'4','e':'3','i':'1','o':'0','s':'5','t':'7','b':'8','g':'9'};
const invertedMap = {'a':'ɐ','b':'q','c':'ɔ','d':'p','e':'ǝ','f':'ɟ','g':'ƃ','h':'ɥ','i':'ᴉ','j':'ɾ','k':'ʞ','l':'l','m':'ɯ','n':'u','o':'o','p':'d','q':'b','r':'ɹ','s':'s','t':'ʇ','u':'n','v':'ʌ','w':'ʍ','x':'x','y':'ʎ','z':'z','A':'∀','B':'q','C':'Ɔ','D':'p','E':'Ǝ','F':'Ⅎ','G':'פ','H':'H','I':'I','J':'ſ','K':'ʞ','L':'˥','M':'W','N':'N','O':'O','P':'d','Q':'O','R':'ᴚ','S':'S','T':'┴','U':'∩','V':'Λ','W':'M','X':'X','Y':'⅄','Z':'Z'};
const hexMap = {'a':'61','b':'62','c':'63','d':'64','e':'65','f':'66','g':'67','h':'68','i':'69','j':'6a','k':'6b','l':'6c','m':'6d','n':'6e','o':'6f','p':'70','q':'71','r':'72','s':'73','t':'74','u':'75','v':'76','w':'77','x':'78','y':'79','z':'7a',' ':'20'};
const morseMap = {'a':'.-','b':'-...','c':'-.-.','d':'-..','e':'.','f':'..-.','g':'--.','h':'....','i':'..','j':'.---','k':'-.-','l':'.-..','m':'--','n':'-.','o':'---','p':'.--.','q':'--.-','r':'.-.','s':'...','t':'-','u':'..-','v':'...-','w':'.--','x':'-..-','y':'-.--','z':'--..',' ':'/'};
const miniMap = {'a':'ᵃ','b':'ᵇ','c':'ᶜ','d':'ᵈ','e':'ᵉ','f':'ᶠ','g':'ᵍ','h':'ʰ','i':'ⁱ','j':'ʲ','k':'ᵏ','l':'ˡ','m':'ᵐ','n':'ⁿ','o':'ᵒ','p':'ᵖ','q':'ᵠ','r':'ʳ','s':'ˢ','t':'ᵗ','u':'ᵘ','v':'ᵛ','w':'ʷ','x':'ˣ','y':'ʸ','z':'ᶻ'};
const greekMap = {'a':'Λ','b':'ß','c':'ς','d':'D','e':'Σ','f':'F','g':'G','h':'Ή','i':'Ι','j':'J','k':'Κ','l':'L','m':'M','n':'Π','o':'Θ','p':'Ρ','q':'Q','r':'Γ','s':'Σ','t':'Τ','u':'Ц','v':'V','w':'Ш','x':'Χ','y':'Υ','z':'Z'};

// Helper Functions
function toUnicode(text, upperStart, lowerStart, digitStart, patchMap = {}) {
    return text.split('').map(c => {
        if (patchMap && patchMap[c]) return patchMap[c];
        const code = c.charCodeAt(0);
        if (code >= 65 && code <= 90 && upperStart) {
            return String.fromCodePoint(upperStart + (code - 65));
        }
        if (code >= 97 && code <= 122 && lowerStart) {
            return String.fromCodePoint(lowerStart + (code - 97));
        }
        if (code >= 48 && code <= 57 && digitStart) {
            return String.fromCodePoint(digitStart + (code - 48));
        }
        return c;
    }).join('');
}

function combine(text, char) {
    return text.split('').map(c => c + char).join('');
}

function mapString(text, map) {
    return text.split('').map(c => map[c.toLowerCase()] ? map[c.toLowerCase()] + ' ' : c).join('').trim();
}

function zalgo(text) {
    const marks = ['\u030d', '\u030e', '\u0304', '\u0305', '\u033f', '\u0311', '\u0306', '\u0310', '\u0352', '\u0357', '\u0351', '\u0301', '\u030b', '\u030f', '\u0312', '\u0313', '\u0314', '\u033d', '\u0309', '\u0363', '\u0364', '\u0365', '\u0366', '\u0367', '\u0368', '\u0369', '\u036a', '\u036b', '\u036c', '\u036d', '\u036e', '\u036f', '\u033e', '\u035b', '\u0346', '\u031a', '\u0316', '\u0317', '\u0318', '\u0319', '\u031c', '\u031d', '\u0320', '\u0324', '\u0325', '\u0326', '\u0329', '\u032a', '\u032b', '\u032c', '\u032d', '\u032e', '\u032f', '\u0330', '\u0331', '\u0332', '\u0333', '\u0339', '\u033a', '\u033b', '\u033c', '\u0345', '\u0347', '\u0348', '\u0349', '\u034d', '\u034e', '\u0353', '\u0354', '\u0355', '\u0356', '\u0359', '\u035a', '\u0323'];
    return text.split('').map(c => {
        if(c === ' ') return c;
        let s = c;
        for(let i=0; i<3; i++) s += marks[Math.floor(Math.random()*marks.length)];
        return s;
    }).join('');
}

// Styles Configuration (80+ Styles)
const styles = [
    // 💪 Bold
    { name: "Sans Bold", cat: "💪 Bold", fn: t => toUnicode(t, 0x1D5D4, 0x1D5EE, 0x1D7EC) },
    { name: "Serif Bold", cat: "💪 Bold", fn: t => toUnicode(t, 0x1D400, 0x1D41A, 0x1D7CE) },
    { name: "Bold Italic", cat: "💪 Bold", fn: t => toUnicode(t, 0x1D63C, 0x1D656, null) },
    { name: "Serif Bold Italic", cat: "💪 Bold", fn: t => toUnicode(t, 0x1D468, 0x1D482, null) },
    { name: "Fraktur Bold", cat: "💪 Bold", fn: t => toUnicode(t, 0x1D56C, 0x1D586, null) },
    { name: "Bold Script", cat: "💪 Bold", fn: t => toUnicode(t, 0x1D4D0, 0x1D4EA, null) },
    { name: "Thick Block", cat: "💪 Bold", fn: t => `【 ${t} 】` },

    // ✨ Aesthetic
    { name: "Script", cat: "✨ Aesthetic", fn: t => toUnicode(t, 0x1D49C, 0x1D4B6, null, patches.script) },
    { name: "Italic", cat: "✨ Aesthetic", fn: t => toUnicode(t, 0x1D608, 0x1D622, null, patches.italic) },
    { name: "Wavy", cat: "✨ Aesthetic", fn: t => combine(t, '\u0330') },
    { name: "Dreamy", cat: "✨ Aesthetic", fn: t => `⋆✧ ${t} ✧⋆` },
    { name: "Moon", cat: "✨ Aesthetic", fn: t => `☾ ${t} ☽` },
    { name: "Ocean", cat: "✨ Aesthetic", fn: t => `🌊 ${t} 🌊` },
    { name: "Stars", cat: "✨ Aesthetic", fn: t => `✦ ${t} ✦` },
    { name: "Cloud", cat: "✨ Aesthetic", fn: t => `☁️ ${t} ☁️` },
    { name: "Butterfly", cat: "✨ Aesthetic", fn: t => `🦋 ${t} 🦋` },
    { name: "Music", cat: "✨ Aesthetic", fn: t => `♫ ${t} ♫` },

    // 🔥 Viral
    { name: "Old English", cat: "🔥 Viral", fn: t => toUnicode(t, 0x1D504, 0x1D51E, null, patches.fraktur) },
    { name: "Vaporwave", cat: "🔥 Viral", fn: t => toUnicode(t, 0xFF21, 0xFF41, 0xFF10) },
    { name: "Strikethrough", cat: "🔥 Viral", fn: t => combine(t, '\u0336') },
    { name: "Inverted", cat: "🔥 Viral", fn: t => t.split('').reverse().map(c => invertedMap[c] || c).join('') },
    { name: "Fire", cat: "🔥 Viral", fn: t => `🔥 ${t} 🔥` },
    { name: "Underline", cat: "🔥 Viral", fn: t => combine(t, '\u0332') },
    { name: "Slashes", cat: "🔥 Viral", fn: t => combine(t, '\u0338') },
    { name: "Double Underline", cat: "🔥 Viral", fn: t => combine(t, '\u0333') },
    { name: "Tilde Strike", cat: "🔥 Viral", fn: t => combine(t, '\u0334') },

    // 😎 Cool
    { name: "Small Caps", cat: "😎 Cool", fn: t => t.split('').map(c => smallCapsMap[c] || c).join('') },
    { name: "Double Struck", cat: "😎 Cool", fn: t => toUnicode(t, 0x1D538, 0x1D552, 0x1D7D8, patches.doubleStruck) },
    { name: "Cyber", cat: "😎 Cool", fn: t => `░ ${t} ░` },
    { name: "L33t", cat: "😎 Cool", fn: t => t.split('').map(c => l33tMap[c.toLowerCase()] || c).join('') },
    { name: "Mirror", cat: "😎 Cool", fn: t => t.split('').reverse().join('') },
    { name: "Squares", cat: "😎 Cool", fn: t => toUnicode(t.toUpperCase(), 0x1F130, null, null) },
    { name: "Dark Squares", cat: "😎 Cool", fn: t => toUnicode(t.toUpperCase(), 0x1F170, null, null) },
    { name: "Parenthesis", cat: "😎 Cool", fn: t => toUnicode(t.toLowerCase(), null, 0x249C, 0x2474) },
    { name: "Hexadecimal", cat: "😎 Cool", fn: t => mapString(t, hexMap) },
    { name: "Morse Code", cat: "😎 Cool", fn: t => mapString(t, morseMap) },

    // 💕 Cute
    { name: "Circled", cat: "💕 Cute", fn: t => toUnicode(t, 0x24B6, 0x24D0, 0x2460) },
    { name: "Dark Circled", cat: "💕 Cute", fn: t => toUnicode(t.toUpperCase(), 0x1F150, null, null) },
    { name: "Heart", cat: "💕 Cute", fn: t => `💕 ${t} 💕` },
    { name: "Star", cat: "💕 Cute", fn: t => `⭐ ${t} ⭐` },
    { name: "Flower", cat: "💕 Cute", fn: t => `🌸 ${t} 🌸` },
    { name: "Rainbow", cat: "💕 Cute", fn: t => `🌈 ${t} 🌈` },
    { name: "Sparkle", cat: "💕 Cute", fn: t => `✨ ${t} ✨` },
    { name: "Bow", cat: "💕 Cute", fn: t => `🎀 ${t} 🎀` },
    { name: "Bear", cat: "💕 Cute", fn: t => `ʕ•ᴥ•ʔ ${t} ʕ•ᴥ•ʔ` },
    { name: "Cat", cat: "💕 Cute", fn: t => `(=^･ω･^=) ${t}` },
    { name: "Bunny", cat: "💕 Cute", fn: t => `(⁄ ⁄•⁄ω⁄•⁄ ⁄) ${t}` },

    // 👑 Elegant
    { name: "Calligraphy", cat: "👑 Elegant", fn: t => toUnicode(t, 0x1D4D0, 0x1D4EA, null) },
    { name: "Royal", cat: "👑 Elegant", fn: t => `👑 ${t} 👑` },
    { name: "Diamond", cat: "👑 Elegant", fn: t => `💎 ${t} 💎` },
    { name: "Crown", cat: "👑 Elegant", fn: t => `♕ ${t} ♕` },
    { name: "Vintage", cat: "👑 Elegant", fn: t => `℣ⓘⓝⓣⓐⓖⓔ ${t}` },
    { name: "Fancy", cat: "👑 Elegant", fn: t => `°º¤ø,¸¸,ø¤º°\`°º¤ø,¸ ${t} ¸,ø¤º°\`°º¤ø,¸¸,ø¤º°` },
    { name: "Luxury", cat: "👑 Elegant", fn: t => `✧･ﾟ: *✧･ﾟ:* ${t} *:･ﾟ✧*:･ﾟ✧` },
    { name: "Cursive", cat: "👑 Elegant", fn: t => `𝒯𝒽𝑒 ${t}` },

    // 🎮 Gaming
    { name: "Controller", cat: "🎮 Gaming", fn: t => `🎮 ${t} 🎮` },
    { name: "Trophy", cat: "🎮 Gaming", fn: t => `🏆 ${t} 🏆` },
    { name: "Pixel", cat: "🎮 Gaming", fn: t => `👾 ${t} 👾` },
    { name: "Ghost", cat: "🎮 Gaming", fn: t => `👻 ${t} 👻` },
    { name: "Rocket", cat: "🎮 Gaming", fn: t => `🚀 ${t} 🚀` },
    { name: "Swords", cat: "🎮 Gaming", fn: t => `⚔️ ${t} ⚔️` },
    { name: "Crosshair", cat: "🎮 Gaming", fn: t => `⊹╰(⌣ʟ⌣)╯⊹ ${t}` },
    { name: "Sniper", cat: "🎮 Gaming", fn: t => `︻デ═一 ${t}` },

    // 🇵🇰 Urdu/Arabic
    { name: "Arabic Style", cat: "🇵🇰 Urdu/Arabic", fn: t => t.split('').map(c => arabicMap[c.toLowerCase()] || c).join('') },
    { name: "Urdu Stars", cat: "🇵🇰 Urdu/Arabic", fn: t => `۞ ${t} ۞` },
    { name: "Decorative", cat: "🇵🇰 Urdu/Arabic", fn: t => `꧁ ${t} ꧂` },
    { name: "Floral", cat: "🇵🇰 Urdu/Arabic", fn: t => `✿ ٭ ${t} ٭ ✿` },
    { name: "Bismillah", cat: "🇵🇰 Urdu/Arabic", fn: t => `بِسْمِ اللَّهِ ${t}` },
    { name: "Crescent", cat: "🇵🇰 Urdu/Arabic", fn: t => `☪ ${t} ☪` },
    { name: "Calligraphic", cat: "🇵🇰 Urdu/Arabic", fn: t => `⚝ ${t} ⚝` },

    // 🌍 Flags (20+ styles)
    { name: "Regional Indicator", cat: "🌍 Flags", fn: t => toUnicode(t.toUpperCase(), 0x1F1E6, null, null) },
    { name: "Classic Boxed", cat: "😎 Cool", fn: t => toUnicode(t.toUpperCase(), 0x1F130, null, null) },
    { name: "Fullwidth", cat: "😎 Cool", fn: t => toUnicode(t, 0xFF21, 0xFF41, 0xFF10) },
    { name: "Mini Superscript", cat: "💕 Cute", fn: t => t.split('').map(c => miniMap[c.toLowerCase()] || c).join('') },
    { name: "Zalgo Glitch", cat: "🔥 Viral", fn: t => zalgo(t) },
    { name: "Bracket", cat: "😎 Cool", fn: t => `『${t}』` },
    { name: "Fancy Dots", cat: "👑 Elegant", fn: t => `•·.·'·.·• ${t} •·.·'·.·•` },
    { name: "Greek Style", cat: "✨ Aesthetic", fn: t => t.split('').map(c => greekMap[c.toLowerCase()] || c).join('') },
    { name: "Blossom", cat: "💕 Cute", fn: t => `🌸${t}🌸` },
    { name: "USA", cat: "🌍 Flags", fn: t => `🇺🇸 ${t} 🇺🇸` },
    { name: "UK", cat: "🌍 Flags", fn: t => `🇬🇧 ${t} 🇬🇧` },
    { name: "Canada", cat: "🌍 Flags", fn: t => `🇨🇦 ${t} 🇨🇦` },
    { name: "Australia", cat: "🌍 Flags", fn: t => `🇦🇺 ${t} 🇦🇺` },
    { name: "Pakistan", cat: "🌍 Flags", fn: t => `🇵🇰 ${t} 🇵🇰` },
    { name: "India", cat: "🌍 Flags", fn: t => `🇮🇳 ${t}🇮🇳` },
    { name: "Japan", cat: "🌍 Flags", fn: t => `🇯🇵 ${t} 🇯🇵` },
    { name: "South Korea", cat: "🌍 Flags", fn: t => `🇰🇷 ${t} 🇰🇷` },
    { name: "Brazil", cat: "🌍 Flags", fn: t => `🇧🇷 ${t} 🇧🇷` },
    { name: "Germany", cat: "🌍 Flags", fn: t => `🇩🇪 ${t} 🇩🇪` },
    { name: "France", cat: "🌍 Flags", fn: t => `🇫🇷 ${t} 🇫🇷` },
    { name: "Italy", cat: "🌍 Flags", fn: t => `🇮🇹 ${t} 🇮🇹` },
    { name: "Spain", cat: "🌍 Flags", fn: t => `🇪🇸 ${t} 🇪🇸` },
    { name: "Mexico", cat: "🌍 Flags", fn: t => `🇲🇽 ${t} 🇲🇽` },
    { name: "Argentina", cat: "🌍 Flags", fn: t => `🇦🇷 ${t} 🇦🇷` },
    { name: "South Africa", cat: "🌍 Flags", fn: t => `🇿🇦 ${t} 🇿🇦` },
    { name: "Nigeria", cat: "🌍 Flags", fn: t => `🇳🇬 ${t} 🇳🇬` },
    { name: "Egypt", cat: "🌍 Flags", fn: t => `🇪🇬 ${t} 🇪🇬` },
    { name: "Turkey", cat: "🌍 Flags", fn: t => `🇹🇷 ${t} 🇹🇷` },
    { name: "Saudi Arabia", cat: "🌍 Flags", fn: t => `🇸🇦 ${t} 🇸🇦` },
    { name: "UAE", cat: "🌍 Flags", fn: t => `🇦🇪 ${t} 🇦🇪` }
];

// State
let currentText = "TextCraft Pro"; 
let searchQuery = "";
let activeCategory = "All";
let favorites = JSON.parse(localStorage.getItem('textcraft_favorites') || '[]');

// DOM Elements (Only initialize if they exist on the page)
const inputEl = document.getElementById('text-input');
const countEl = document.getElementById('count');
const searchEl = document.getElementById('search-input');
const catContainer = document.getElementById('category-filters');
const resultsContainer = document.getElementById('results');
const shareBtn = document.getElementById('share-btn');

function initGenerator() {
    if(!inputEl || !resultsContainer) return; // Not on a generator page

    // Generate category buttons
    const categories = ["All", "Favorites", ...new Set(styles.map(s => s.cat))];
    catContainer.innerHTML = categories.map(cat => 
        `<button class="cat-btn ${cat === activeCategory ? 'active' : ''}" data-cat="${cat}">${cat}</button>`
    ).join('');

    // Attach category listeners
    document.querySelectorAll('.cat-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            activeCategory = e.target.dataset.cat;
            render();
        });
    });

    // Input listeners
    inputEl.addEventListener('input', (e) => {
        currentText = e.target.value || "TextCraft Pro";
        countEl.textContent = e.target.value.length;
        render();
    });

    searchEl.addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase();
        render();
    });

    shareBtn.addEventListener('click', () => {
        const url = new URL(window.location.href);
        if (inputEl.value) {
            url.searchParams.set('t', inputEl.value);
        }
        navigator.clipboard.writeText(url.toString()).then(() => {
            const original = shareBtn.innerHTML;
            shareBtn.innerHTML = '<i class="fa-solid fa-check"></i> Copied!';
            shareBtn.style.color = 'var(--success)';
            setTimeout(() => {
                shareBtn.innerHTML = original;
                shareBtn.style.color = '';
            }, 2000);
        });
    });

    // Check URL params
    const params = new URLSearchParams(window.location.search);
    if(params.has('t') && params.get('t').trim() !== '') {
        inputEl.value = params.get('t');
        currentText = params.get('t');
        countEl.textContent = currentText.length;
    } else {
        countEl.textContent = 0;
    }

    render();
}

function render() {
    if(!resultsContainer) return;

    let filtered = styles.filter(s => {
        const matchesSearch = s.name.toLowerCase().includes(searchQuery) || s.cat.toLowerCase().includes(searchQuery);
        const matchesCat = activeCategory === "All" || 
                           (activeCategory === "Favorites" && favorites.includes(s.name)) ||
                           s.cat === activeCategory;
        return matchesSearch && matchesCat;
    });

    if (filtered.length === 0) {
        resultsContainer.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--text-muted); font-size: 1.2rem;">
            <i class="fa-regular fa-folder-open" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.5; display: block;"></i>
            No styles found matching your criteria.
        </div>`;
        return;
    }

    resultsContainer.innerHTML = filtered.map(s => {
        const isFav = favorites.includes(s.name);
        return `
            <div class="style-card glass" data-name="${s.name}">
                <div class="card-header">
                    <span class="style-name">${s.name}</span>
                    <button class="fav-btn ${isFav ? 'active' : ''}" onclick="toggleFav('${s.name}', this)">
                        <i class="fa-${isFav ? 'solid' : 'regular'} fa-heart"></i>
                    </button>
                </div>
                <div class="preview-text" id="preview-${s.name.replace(/\s+/g, '-')}"></div>
                <button class="copy-btn" onclick="copyText(this)">
                    <i class="fa-regular fa-copy"></i> Copy
                </button>
            </div>
        `;
    }).join('');

    // Safely inject text using textContent
    filtered.forEach(s => {
        const resultText = s.fn(currentText);
        const el = document.getElementById(`preview-${s.name.replace(/\s+/g, '-')}`);
        if(el) el.textContent = resultText;
    });
}

window.toggleFav = function(name, btn) {
    if (favorites.includes(name)) {
        favorites = favorites.filter(f => f !== name);
        btn.classList.remove('active');
        btn.innerHTML = '<i class="fa-regular fa-heart"></i>';
    } else {
        favorites.push(name);
        btn.classList.add('active');
        btn.innerHTML = '<i class="fa-solid fa-heart"></i>';
    }
    localStorage.setItem('textcraft_favorites', JSON.stringify(favorites));
    
    if (activeCategory === "Favorites") render();
}

window.copyText = function(btn) {
    const card = btn.closest('.style-card');
    const text = card.querySelector('.preview-text').textContent;
    
    navigator.clipboard.writeText(text).then(() => {
        const original = btn.innerHTML;
        btn.classList.add('copied');
        btn.classList.add('animate-pop');
        btn.innerHTML = '<i class="fa-solid fa-check"></i> Copied!';
        
        setTimeout(() => {
            btn.classList.remove('copied');
            btn.classList.remove('animate-pop');
            btn.innerHTML = original;
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy!', err);
        btn.innerHTML = '<i class="fa-solid fa-xmark"></i> Error';
        setTimeout(() => btn.innerHTML = '<i class="fa-regular fa-copy"></i> Copy', 2000);
    });
}

// Theme logic (Applies to all pages)
function initTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    if(!themeToggle) return;
    
    const themeIcon = themeToggle.querySelector('i');
    
    let currentTheme = localStorage.getItem('textcraft_theme') || 'dark';
    if (currentTheme === 'light') {
        document.documentElement.setAttribute('data-theme', 'light');
        themeIcon.classList.replace('fa-moon', 'fa-sun');
    }

    themeToggle.addEventListener('click', () => {
        currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', currentTheme);
        localStorage.setItem('textcraft_theme', currentTheme);
        
        if (currentTheme === 'light') {
            themeIcon.classList.replace('fa-moon', 'fa-sun');
        } else {
            themeIcon.classList.replace('fa-sun', 'fa-moon');
        }
    });
}

// FAQ Logic
function initFAQ() {
    const faqs = document.querySelectorAll('.faq-question');
    faqs.forEach(faq => {
        faq.addEventListener('click', () => {
            const isExpanded = faq.getAttribute('aria-expanded') === 'true';
            
            // Close all others
            faqs.forEach(f => f.setAttribute('aria-expanded', 'false'));
            
            // Toggle current
            if (!isExpanded) {
                faq.setAttribute('aria-expanded', 'true');
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initGenerator();
    initFAQ();
});
