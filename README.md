# 👋 Welcome to Your New Portfolio!

Congratulations! You now have a premium, professional portfolio website running on your machine. This document explains everything you need to know about your new site, how to run it, and how to make it your own.

---

## 🛠️ Tech Stack & Languages
I built this website using modern, high-performance technologies:

*   **React.js (v19)**: The library for building the user interface.
*   **Vite**: A super-fast build tool to run your project instantly.
*   **Vanilla CSS**: Custom styling for that deep, premium dark theme (no heavy frameworks like Tailwind to keep it lightweight).
*   **Framer Motion**: Powering those smooth fade-in and slide-up animations.
*   **JavaScript (ES6+)**: The logic behind the components.

---

## 🚀 How to Run the Website

### Option 1: The "Easy" Way (Recommended)
I created a special script just for you because setting up environments can be annoying.
1.  Open your project folder (`my_portfolio`).
2.  Look for the file **`Start_Website.bat`** (it might have a gear icon).
3.  **Double-click it**.
    *   This will automatically check for Node.js, install any missing libraries, and launch your browser.

### Option 2: The Manual Way (For Developers)
If you want to run it like a pro in your terminal:
1.  Open a terminal in this folder.
2.  Run `npm install` (only needed the first time).
3.  Run `npm run dev`.
    *   *Note*: If it says "npm not found", you need to restart your terminal or add Node.js to your PATH.

---

## 🎨 How to Customize It
I designed the code to be very **modular**, meaning you can change the content without breaking the code.

### 1. Changing Text, Experience, & Projects
You don't need to dig through complex React files.
*   Go to: `src/data.js`
*   Open it in VS Code or Notepad.
*   You will see lists for `personalInfo`, `experience`, `projects`, and `skills`.
*   **Edit the text** inside the quotes to update your info. It will reflect on the website instantly!

### 2. Updating Your Resume
*   Your resume file is located at: `src/assets/resume.pdf`
*   To update it, simply **paste your new PDF file** into that folder and **rename it** to `resume.pdf` (replacing the old one).

### 3. Changing Colors
Want a different accent color than Teal?
*   Go to: `src/index.css`
*   Look for `:root` at the top.
*   Change `--accent: #64ffda;` to any color code you like (e.g., `#ff6b6b` for red/pink).

---

## 🌐 How to Deploy (Go Live!)
To share this link with recruiters, you need to host it. **Vercel** is free and easiest.

1.  **Push to GitHub**:
    *   Create a repository on [GitHub.com](https://github.com).
    *   Push this code to it.
2.  **Deploy on Vercel**:
    *   Go to [Vercel.com](https://vercel.com) and sign up.
    *   Click **"Add New Project"** -> **"Import"**.
    *   Select your GitHub repository.
    *   Click **Deploy**.
3.  **Done!** Vercel will give you a live URL (e.g., `shayan-portfolio.vercel.app`) to share with the world.

---

Enjoy your new site! 🚀
*Designed & Built for Shayan Raza*
