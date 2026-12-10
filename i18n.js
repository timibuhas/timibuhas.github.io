/* ==================== I18N (RO / EN) ====================
 * Textul românesc este luat direct din HTML (atributele data-i18n*),
 * aici sunt doar traducerile în engleză + mesajele folosite din JS.
 */
const translations = {
    en: {
        'nav.home': 'Home',
        'nav.about': 'About',
        'nav.skills': 'Skills',
        'nav.projects': 'Projects',
        'nav.experience': 'Experience',

        'hero.greeting': 'Hi, I\'m ',
        'hero.downloadCv': 'Download CV',
        'hero.contactMe': 'Contact me',

        'about.title': 'About me',
        'about.p1': 'Hi! I\'m Timotei. I\'ve been passionate about building apps and games since I was a kid. In high school I started building my first simple games and applications, and since then I\'ve gathered over 4 years of experience developing modern web applications, in professional as well as personal and academic projects. I mostly work with React, Next.js, .NET and PostgreSQL, and I enjoy building applications that solve real problems and make people\'s work easier.',

        'info.location': 'Location',
        'info.city': 'Oradea, Romania',
        'info.availability': 'Availability',
        'info.languages': 'Languages',
        'info.languagesValue': 'Romanian, English',

        'edu.title': 'Education',
        'edu.bac': 'Baccalaureate',
        'edu.bacSchool': '"Iosif Vulcan" National College, Mathematics & Computer Science profile',
        'edu.bachelor': 'Bachelor\'s Degree in Information Technology',
        'edu.university': 'University of Oradea, Faculty of Electrical Engineering and Information Technology',
        'edu.master': 'Master\'s Degree in Information Technology Management',
        'edu.inProgress': 'In progress',

        'skills.title': 'Skills & Technologies',
        'skills.techTitle': 'Technologies I work with',

        'projects.title': 'My projects',
        'projects.all': 'All',
        'proj.docgen': 'Web application for an electrical installation company that automates the paperwork for grid connection and photovoltaic projects. It generates the Word documents and electrical diagrams, reads ID card data via OCR and automatically submits ATR requests on the distributor\'s portal.',
        'proj.tapticket': 'Full-stack web application for managing a cinema (bachelor\'s thesis project). It lets users browse the movie catalog, book seats through an interactive visual seat picker, talk to a conversational AI assistant, and includes a complete admin panel.',
        'proj.schedule': 'Web application for scheduling a church\'s live production team. Members sign up for positions themselves, following automatically calculated fairness rules, while an admin approves accounts and manages the schedule. Reminders are sent via SMS.',
        'proj.carrental': 'Application for managing a car rental company. It handles the car fleet, bookings and customers.',
        'proj.wave': 'Shooter game in which the player survives increasingly difficult waves of zombies, featuring core mechanics such as spawning, combat and difficulty progression.',
        'proj.cardmatch': 'Card matching (memory) game. The goal is to find all pairs of identical cards in as few attempts and as little time as possible.',
        'proj.minesweeper': 'Minesweeper game that recreates the classic mechanics, built as an educational project for learning desktop application development and object-oriented programming.',
        'proj.phonebook': 'Phonebook application built with PHP, MySQL and React that manages contacts and groups through CRUD operations and search features, developed as my high school final certification project in 12th grade.',
        'proj.sort': 'React.js project that visualizes sorting algorithms such as Bubble Sort, Quick Sort and Selection Sort, letting you follow step by step how they work on randomly generated data, to make their logic easier to understand and demonstrate.',
        'proj.colormem': 'Color-based memory game built in .NET WPF, in which the player has to reproduce randomly generated color sequences, with difficulty increasing every 5 rounds, made as an educational project for learning desktop development and event-driven interactive logic.',

        'exp.title': 'Professional Experience',
        'exp.free.period': 'Jun 2026 – Present',
        'exp.free.main': 'Developed the <a href="#project-document-generator" class="exp-link">Document Generator</a> web application for an electrical installation company, automating the paperwork for grid connection and photovoltaic projects',
        'exp.free.schedule': 'Developed the <a href="#project-schedule-app" class="exp-link">Schedule App</a> web application for a church, where members of the live production team pick their own shifts, with slots split evenly between members and SMS reminders',
        'exp.free.sub1': 'Management of clients, companies, grid connection and photovoltaic projects',
        'exp.free.sub2': 'Automatic generation of Word documents from templates and single-line electrical diagrams for each project',
        'exp.free.sub3': 'ID card reading via OCR, eliminating manual data entry',
        'exp.free.sub4': 'Automatic submission of ATR requests (residential, non-residential, prosumer) on the energy distributor\'s portal',
        'exp.free.sub5': 'Scheduled SMS reminders for clients and an automatic weekly email report with new projects and their status',
        'exp.ovi.period': 'Jun 2022 – May 2026',
        'exp.ovi.1': 'Developed an internal application for automating document generation, reducing manual workload and improving processing efficiency',
        'exp.ovi.2': 'Implemented workflow automation for creating and managing documents',
        'exp.ovi.3': 'Improved operational efficiency by eliminating repetitive administrative tasks',
        'exp.ovi.4': 'Designed and maintained a scalable solution for managing internal documents',

        'contact.subtitle': 'Send me a message and I\'ll get back to you within 24h.',
        'contact.hours': 'Working hours',
        'contact.hoursValue': 'Monday – Friday, 9:00 – 18:00',

        'form.name': 'Full name',
        'form.namePh': 'John Smith',
        'form.email': 'Email address',
        'form.emailPh': 'john@example.com',
        'form.subject': 'Subject',
        'form.subjectPh': 'Web project collaboration',
        'form.message': 'Message',
        'form.messagePh': 'Describe your project or question...',
        'form.send': 'Send Message',
        'form.sending': 'Sending...',
        'form.success': 'Your message was sent successfully! I\'ll get back to you soon.',

        'footer.rights': '© 2026 Timotei Buhas. All rights reserved.',

        'aria.menu': 'Menu',
        'aria.top': 'Back to top'
    }
};

/* Mesaje folosite din script.js (validare formular, erori) */
const jsMessages = {
    ro: {
        required: 'Acest câmp este obligatoriu.',
        invalidEmail: 'Te rugăm să introduci o adresă de email validă.',
        shortMessage: 'Mesajul trebuie să aibă cel puțin 20 de caractere.',
        nameRequired: 'Te rugăm să introduci numele tău.',
        emailRequired: 'Te rugăm să introduci emailul tău.',
        subjectRequired: 'Te rugăm să introduci subiectul.',
        messageRequired: 'Te rugăm să introduci un mesaj.',
        sendError: 'A apărut o eroare la trimitere. Te rugăm să încerci din nou sau scrie direct la timoteibuhas@gmail.com'
    },
    en: {
        required: 'This field is required.',
        invalidEmail: 'Please enter a valid email address.',
        shortMessage: 'The message must be at least 20 characters long.',
        nameRequired: 'Please enter your name.',
        emailRequired: 'Please enter your email.',
        subjectRequired: 'Please enter a subject.',
        messageRequired: 'Please enter a message.',
        sendError: 'Something went wrong while sending. Please try again or write directly to timoteibuhas@gmail.com'
    }
};

const SUPPORTED_LANGS = ['ro', 'en'];
let currentLang = 'ro';

function t(key) {
    return (jsMessages[currentLang] && jsMessages[currentLang][key]) || jsMessages.ro[key] || key;
}

// Salvăm textul original (RO) din HTML ca să-l putem restaura
const originals = new WeakMap();
const i18nAttrs = [
    { attr: 'data-i18n',             get: el => el.innerHTML,                     set: (el, v) => { el.innerHTML = v; } },
    { attr: 'data-i18n-placeholder', get: el => el.getAttribute('placeholder'),   set: (el, v) => el.setAttribute('placeholder', v) },
    { attr: 'data-i18n-title',       get: el => el.getAttribute('title'),         set: (el, v) => el.setAttribute('title', v) },
    { attr: 'data-i18n-aria',        get: el => el.getAttribute('aria-label'),    set: (el, v) => el.setAttribute('aria-label', v) }
];

function captureOriginals() {
    i18nAttrs.forEach(({ attr, get }) => {
        document.querySelectorAll(`[${attr}]`).forEach(el => {
            const store = originals.get(el) || {};
            store[attr] = get(el);
            originals.set(el, store);
        });
    });
}

function applyLanguage(lang) {
    if (!SUPPORTED_LANGS.includes(lang)) lang = 'ro';
    currentLang = lang;

    i18nAttrs.forEach(({ attr, set }) => {
        document.querySelectorAll(`[${attr}]`).forEach(el => {
            const key = el.getAttribute(attr);
            const value = lang === 'ro'
                ? (originals.get(el) || {})[attr]
                : translations[lang][key];
            if (value != null) set(el, value);
        });
    });

    document.documentElement.lang = lang;

    document.querySelectorAll('#lang-toggle [data-lang]').forEach(span => {
        span.classList.toggle('active', span.dataset.lang === lang);
    });

    try { localStorage.setItem('lang', lang); } catch (e) { /* ignore */ }

    document.dispatchEvent(new CustomEvent('languagechange', { detail: { lang } }));
}

captureOriginals();

(function initLanguage() {
    let saved = null;
    try { saved = localStorage.getItem('lang'); } catch (e) { /* ignore */ }
    applyLanguage(saved || 'en');

    const toggle = document.getElementById('lang-toggle');
    if (toggle) {
        toggle.addEventListener('click', () => {
            applyLanguage(currentLang === 'ro' ? 'en' : 'ro');
        });
    }
})();