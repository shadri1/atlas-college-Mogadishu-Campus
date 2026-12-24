# Atlas College - Official School Website

> **Institution:** Atlas College  
> **Physical Location:** Digfer Road, Mogadishu, Banaadir, Somalia  
> **Profile:** Modern Educational and Professional Training Institution  
> **Brand Identity:** Modern, trustworthy, welcoming, educational, and professional  

---

## 🌟 Overview

This is the complete, modern, realistic, and fully responsive official website for **Atlas College** in Mogadishu, Somalia. Designed with high academic standards, clean layout structure, realistic photography, and frictionless WhatsApp integration.

### Core Features

- **Responsive Multi-Page Structure:**
  - `index.html`: Flagship homepage featuring a dynamic hero section, intake notice banner, core educational services, featured course cards, reasons to choose Atlas College, campus photo preview, and admission CTA.
  - `about.html`: Detailed institutional background, educational philosophy, mission, vision, and core values.
  - `courses.html`: Interactive, filterable course catalogue with detailed descriptions, curriculum checklists, duration/level tags, shift tables, and instant WhatsApp inquiry triggers.
  - `media.html`: Media hub linking to Gallery, News and Events.
  - `news.html`: News & announcements (edit the `news-card` blocks).
  - `events.html`: Events list (edit the `event-card` blocks).
  - `gallery.html`: High-resolution photo gallery showcasing computer labs, classroom discussions, presentations, and student community with an interactive **full-screen Lightbox viewer**.
  - `contact.html`: Official contact channels, interactive validated contact form, embedded interactive Google Maps centered on Digfer Road, Mogadishu, office hours, and admissions FAQ.
- **WhatsApp Integration:**
  - Floating WhatsApp action button with official `#25D366` branding positioned at the bottom-right corner of all pages.
  - Interactive greeting popup ("Chat with Admissions on WhatsApp").
  - Pre-filled greeting message:
    `"Hello Atlas College, I would like to enquire about your courses and admission requirements."`
  - Automated WhatsApp forwarding for online admission applications and course inquiries.
- **Centralized Easy Customization:**
  - All phone numbers, emails, addresses, WhatsApp numbers, and shift hours are managed in one single configuration file: `assets/js/config.js`.

---

## 📁 Project Directory Structure

```text
atlas-college-website/
├── index.html                  # Homepage
├── about.html                  # About Us, Mission, Vision & Values
├── courses.html                # Course Catalogue & Syllabi
├── media.html                  # Media hub (Gallery / News / Events)
├── gallery.html                # Campus Photo Gallery with Lightbox
├── news.html                   # News & announcements
├── events.html                 # Events & campus activities
├── contact.html                # Contact Information, Map & Inquiry Form
├── README.md                   # Documentation & Setup Guide
└── assets/
    ├── css/
    │   └── style.css           # Custom CSS Design System & Responsive Styles
    ├── js/
    │   ├── config.js           # Centralized School Configuration (WhatsApp, Phone, Address)
    │   └── main.js             # Navigation, Lightbox, Modals, Form Validation & Handlers
    └── images/
        ├── logo.svg            # Crisp Vector Crest & Typography Logo (Dark Navy)
        ├── logo-white.svg      # Vector Crest & Typography Logo (White for dark backgrounds)
        ├── favicon.svg         # Tab Icon Crest
        ├── hero-students.jpg   # High-resolution educational photography
        ├── about-campus.jpg
        ├── why-lab.jpg
        ├── why-teacher.jpg
        ├── course-computer-packages.jpg
        ├── course-ict.jpg
        ├── course-english.jpg
        ├── course-kiswahili.jpg
        ├── course-graphic-design.jpg
        ├── course-professional.jpg
        └── gallery-1-lab.jpg ... gallery-12-design.jpg
```

---

## ⚙️ How to Update School Information

All primary school contact information, phone numbers, and WhatsApp numbers can be updated in one place:  
Open `assets/js/config.js`:

```javascript
const ATLAS_CONFIG = {
  // School Identity
  schoolName: "Atlas College",
  
  // Physical Location
  location: {
    street: "Digfer Road",
    city: "Mogadishu",
    region: "Banaadir",
    country: "Somalia",
    fullAddress: "Digfer Road, Mogadishu, Banaadir, Somalia"
  },

  // Contact Details
  contact: {
    // Replace with your official WhatsApp number (Country code + number, NO '+' or spaces)
    // Example: For Somalia (+252) 61 500 0000 -> "252615000000"
    whatsappNumber: "252614339900",   // digits only, no "+"
    
    // Display phone numbers
    phonePrimary: "+252 61 XXX XXXX",
    phoneSecondary: "+252 62 XXX XXXX",
    
    // Emails
    emailGeneral: "info@atlascollege.so",
    emailAdmissions: "admissions@atlascollege.so"
  }
};
```

Updating this single file automatically refreshes:
1. The floating WhatsApp link across every page.
2. The pre-filled WhatsApp course enquiry modal.
3. The phone numbers in the top bar and footer.
4. The address in headers, footers, and contact sections.

---

## 🚀 How to Preview and Test Locally

To test the website on your computer using Python:

1. Open PowerShell or Command Prompt.
2. Navigate to the project directory:
   ```powershell
   cd "C:\Users\hb\.gemini\antigravity\scratch\atlas-college-website"
   ```
3. Start Python's built-in web server:
   ```powershell
   python -m http.server 8000
   ```
4. Open your browser and visit:
   ```text
   http://localhost:8000
   ```

---

## 🌐 Deployment Instructions

Because the website is built with clean standard HTML5, CSS3, and modern JavaScript, it can be hosted on any platform without build tools or compilation steps:

- **cPanel / Apache / Nginx:** Upload all files directly to your `public_html/` folder.
- **GitHub Pages:** Push the repository to GitHub and enable GitHub Pages in Settings.
- **Netlify / Vercel:** Drag and drop the `atlas-college-website` folder directly into Netlify Drop or import the repository.

---

## 🎨 Color Palette & Design Tokens

- **Prestige Academic Navy:** `#0A2540`
- **Academy Amber Gold:** `#D97706` / `#F59E0B`
- **Official WhatsApp Green:** `#25D366`
- **Slate Page Neutral:** `#F8FAFC` / `#FFFFFF`
- **Body Slate Typography:** `#0F172A` / `#475569`


---

## 🔗 Social Links (Facebook & TikTok)

In `assets/js/config.js` set the real page addresses under `social`:

```javascript
social: {
  facebook: "https://www.facebook.com/YOUR-PAGE/",
  tiktok: "https://www.tiktok.com/@YOUR-HANDLE"
}
```

Every icon marked `data-social="facebook"` or `data-social="tiktok"` picks these up automatically. Leave a value as `""` to hide that icon.

---

## 🚀 SEO & Speed

- Every page has a unique title/description, canonical URL, Open Graph + Twitter tags and JSON-LD (organisation, breadcrumbs, contact).
- `sitemap.xml` and `robots.txt` are included. **Replace `https://www.atlascollege.so` with your real domain** in all HTML files, `sitemap.xml` and `robots.txt` (find & replace), then submit the sitemap in Google Search Console.
- Pages load `style.min.css`, `main.min.js` and `config.min.js` (deferred). **After editing `style.css`, `main.js` or `config.js`, regenerate the minified files** (`npx clean-css-cli -O2 -o assets/css/style.min.css assets/css/style.css`, `npx terser assets/js/main.js -c -m -o assets/js/main.min.js`, `npx terser assets/js/config.js -c -m -o assets/js/config.min.js`), or edit the `.min` files directly.
- `.htaccess` enables compression and browser caching on Apache/cPanel.
- Images use lazy loading; the home hero image is preloaded.

---

## 📝 Admission Page

`admission.html` collects: Full Name, Tel, Sex, Guardian Name, Guardian Tel, Course, Session, Level of Education and Comment. On submit, the application opens in WhatsApp (to the number in `config.js`) as a ready-written message. Edit the course, session and education options directly in the form's `<select>` lists.
