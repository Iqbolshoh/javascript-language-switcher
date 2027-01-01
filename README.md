# 🌐 JavaScript Language Switcher

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?style=flat-square&logo=bootstrap&logoColor=white)
![Languages](https://img.shields.io/badge/languages-EN_|_RU_|_UZ_|_TJ-blueviolet?style=flat-square)
![No build step](https://img.shields.io/badge/build-not_needed-lightgrey?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)

**JavaScript Language Switcher** is a small **multilingual landing page** that changes every piece of text on the page **instantly, without a reload**. You mark an element with `data-t="key"`, put the translations into one JSON file per language, and about 80 lines of **plain JavaScript** do the rest: load the file, fill in the text, translate form placeholders and the browser tab title, set `<html lang>`, and remember the choice in `localStorage`. It ships with **English, Русский, Özbekça and Тоҷикӣ**. No framework, no build step — a clear reference project for learning i18n in vanilla JavaScript.

![Desktop — English](./screenshots/desktop-en.webp)

## 📑 Table of Contents

- [Features](#-features)
- [Screenshots](#-screenshots)
- [How to Use](#-how-to-use)
- [Getting Started](#️-getting-started)
- [How It Works](#-how-it-works)
- [Adding a New Language](#-adding-a-new-language)
- [Project Structure](#-project-structure)
- [Technologies Used](#-technologies-used)
- [Contributing](#-contributing)
- [License](#-license)
- [Connect with Me](#-connect-with-me)

## 🚀 Features

- 🌍 **Four languages out of the box** — English, Russian, Uzbek (Latin) and Tajik.
- ⚡ **Instant switching** — pick a language in the navbar dropdown and the whole page changes, no reload.
- 🏷️ **Attribute-driven** — any element with `data-t="section.key"` is translated; inputs use `data-t-placeholder="section.key"`.
- 📝 **Everything is translated** — headings, buttons, cards, form labels and placeholders, footer links and the browser tab `<title>`.
- 💾 **Remembers your choice** — the selected language is saved in `localStorage` and restored on the next visit (also on `localhost`).
- ♿ **Correct `<html lang>`** — updated on every switch (`en`, `ru`, `uz`, `tg`), so screen readers and search engines read the right language.
- 🛡️ **Fails safely** — an unknown saved language falls back to English, a missing key keeps the original text, a failed fetch is logged and the page stays usable.
- 📱 **Responsive** — Bootstrap 5 layout with a collapsible navbar on phones.
- 🧩 **Easy to extend** — a new language is one JSON file plus one `<option>`.

## 👀 Screenshots

| English | Русский |
| :---: | :---: |
| ![English](./screenshots/desktop-en.webp) | ![Russian](./screenshots/desktop-ru.webp) |
| **Özbekça** | **Тоҷикӣ** |
| ![Uzbek](./screenshots/desktop-uz.webp) | ![Tajik](./screenshots/desktop-tj.webp) |
| **Language dropdown** | **Full page** |
| ![Language dropdown](./screenshots/desktop-dropdown.webp) | ![Full page](./screenshots/desktop-full.webp) |

### 📱 Mobile

| English | Русский | Özbekça | Тоҷикӣ |
| :---: | :---: | :---: | :---: |
| <img src="./screenshots/mobile-en.webp" alt="Mobile English" width="180"> | <img src="./screenshots/mobile-ru.webp" alt="Mobile Russian" width="180"> | <img src="./screenshots/mobile-uz.webp" alt="Mobile Uzbek" width="180"> | <img src="./screenshots/mobile-tj.webp" alt="Mobile Tajik" width="180"> |
| **Language dropdown** | **Navigation menu** | | |
| <img src="./screenshots/mobile-dropdown.webp" alt="Mobile language dropdown" width="180"> | <img src="./screenshots/mobile-menu.webp" alt="Mobile navigation menu" width="180"> | | |

## 🧭 How to Use

1. Open the page — it starts in **English**, or in the language you picked last time.
2. Choose **English**, **Русский**, **Özbekça** or **Тоҷикӣ** in the dropdown at the top right (on phones it sits under the logo).
3. All text changes at once: the hero, the feature cards, the contact form (labels **and** placeholders), the footer and the tab title.
4. Reload the page or come back later — your language is still selected.

## ⚙️ Getting Started

The page loads its translations with `fetch()`, so open it through a local web server (browsers block `fetch()` on `file://`).

```bash
git clone https://github.com/Iqbolshoh/javascript-language-switcher.git
cd javascript-language-switcher

# any static server works, for example:
python3 -m http.server 8000
# or: php -S localhost:8000
# or: npx serve .
```

Then open **http://localhost:8000**. Bootstrap and Bootstrap Icons come from the jsDelivr CDN, so an internet connection is needed for the styling.

## 🔍 How It Works

```html
<h1 data-t="hero.title">Welcome to our multilingual site!</h1>
<input id="name" placeholder="John Doe" data-t-placeholder="contact.namePlaceholder">
```

```json
{
  "hero": { "title": "Добро пожаловать на наш многоязычный сайт!" },
  "contact": { "namePlaceholder": "Иван Иванов" }
}
```

1. On load, `src/js/lang.js` reads the saved language from `localStorage` (only values that exist in the dropdown are accepted; otherwise `en`).
2. It fetches `src/lang/<lang>.json`.
3. Every `[data-t]` element gets the text at that dotted key path (`hero.title` → `translations.hero.title`); every `[data-t-placeholder]` element gets a new placeholder. Missing keys leave the original text alone.
4. `<html lang>` is set (`tj` maps to the ISO code `tg`).
5. Changing the dropdown saves the new language and repeats steps 2–4.

## 🧩 Adding a New Language

1. Copy `src/lang/en.json` to, for example, `src/lang/fr.json` and translate the values (keep the keys).
2. Add `<option value="fr">Français</option>` to the `#langSwitcher` dropdown in `index.html`.
3. If the file name is not a valid language code, add it to the `htmlLang` map in `src/js/lang.js` (like `tj: "tg"`).

That's it — the new language is selectable and remembered like the others.

## 📂 Project Structure

```
javascript-language-switcher/
├── index.html          # Landing page markup with data-t / data-t-placeholder keys
├── favicon.ico
├── src/
│   ├── css/
│   │   └── styles.css  # Navbar, hero, cards, footer and responsive styles
│   ├── js/
│   │   └── lang.js     # Language detection, loading, persistence and DOM translation
│   └── lang/
│       ├── en.json     # English
│       ├── ru.json     # Russian
│       ├── uz.json     # Uzbek (Latin)
│       └── tj.json     # Tajik
├── screenshots/        # Images used in this README
├── LICENSE
└── README.md
```

## 🛠 Technologies Used

- **HTML5** — semantic markup with `data-*` translation keys
- **CSS3** — custom styles on top of Bootstrap
- **JavaScript (ES6)** — `fetch`, `localStorage`, DOM APIs; no libraries
- **Bootstrap 5.3** and **Bootstrap Icons** — layout, navbar, cards and icons (via CDN)

## 🤝 Contributing

Contributions are welcome! Some ideas:

- detect the visitor's language from `navigator.language` on the first visit;
- keep the language in the URL (`?lang=ru`) so links can be shared;
- cache loaded JSON files so switching back is instant;
- add more languages (Kazakh, Turkish, German…);
- an RTL language (Arabic) with `dir="rtl"` support.

1. Fork the repository.
2. Create a branch: `git checkout -b feature/my-idea`.
3. Commit your changes: `git commit -m "Add my idea"`.
4. Push the branch and open a pull request.

## 📜 License

This project is open-source and available under the [MIT License](./LICENSE).

## 📬 Connect with Me

💬 I love meeting new people and discussing tech, business, and creative ideas. Let's connect! You can reach me on these platforms:

<div align="center">

[![Website](https://img.shields.io/badge/Website-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://iqbolshoh.uz)
[![Gmail](https://img.shields.io/badge/Gmail-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:iilhomjonov777@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/iqbolshoh)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/iqbolshoh)
[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/+998997799333)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/998997799333)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://instagram.com/iqbolshoh.dev)
[![X](https://img.shields.io/badge/X-000000?style=for-the-badge&logo=x&logoColor=white)](https://x.com/iqbolshoh_dev)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@iqbolshoh_dev)

</div>
