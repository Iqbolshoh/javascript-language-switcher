document.addEventListener("DOMContentLoaded", () => {
    const select = document.getElementById("langSwitcher");
    const STORAGE_KEY = "lang";
    const DEFAULT_LANG = "en";

    // Languages offered by the dropdown
    const supported = Array.from(select.options).map(option => option.value);

    // BCP 47 codes for <html lang> (the Tajik file is tj.json, the language code is "tg")
    const htmlLang = { tj: "tg" };

    // Read the saved language, falling back to the default one
    const getLang = () => {
        let saved = null;
        try {
            saved = localStorage.getItem(STORAGE_KEY);
        } catch (e) {
            // localStorage can be blocked (private mode, strict cookie settings)
        }
        return supported.includes(saved) ? saved : DEFAULT_LANG;
    };

    // Save language
    const setLang = (lang) => {
        try {
            localStorage.setItem(STORAGE_KEY, lang);
        } catch (e) {
            // Ignore: the switch still works, it just is not remembered
        }
    };

    let translations = {};

    // Translate by key (e.g. card.title); unknown keys return null
    const t = (key) => {
        const value = key.split(".").reduce((obj, part) => (obj && obj[part] !== undefined) ? obj[part] : null, translations);
        return typeof value === "string" ? value : null;
    };

    // Apply translations to all elements (the <title> tag included)
    const applyTranslations = (lang) => {
        document.querySelectorAll("[data-t]").forEach(el => {
            const value = t(el.getAttribute("data-t"));
            if (value !== null) el.textContent = value;
        });

        document.querySelectorAll("[data-t-placeholder]").forEach(el => {
            const value = t(el.getAttribute("data-t-placeholder"));
            if (value !== null) el.placeholder = value;
        });

        document.documentElement.lang = htmlLang[lang] || lang;
    };

    // Load language file and apply
    const loadLang = (lang) => {
        fetch(`./src/lang/${lang}.json`)
            .then(res => {
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return res.json();
            })
            .then(data => {
                translations = data;
                applyTranslations(lang);
            })
            .catch(err => console.error(`Could not load the "${lang}" translations:`, err));
    };

    // Init language
    const currentLang = getLang();
    select.value = currentLang;
    loadLang(currentLang);

    // On language change
    select.addEventListener("change", () => {
        const lang = select.value;
        setLang(lang);
        loadLang(lang);
    });
});
