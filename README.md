# Quiz It Right — Community Recycling & Waste Separation Web App

An interactive, bilingual (**English** & **Bahasa Melayu**) educational web application designed for **Desa Mentari** residents and community sustainability workshops.

## Features

1. **Community Intro Landing Page (`IntroScreen`)**
   - Highlights the Sunway & Desa Mentari community recycling initiative with a hero photo, 3-step guide, and Malaysian 3R 4-bin overview.
2. **Instant-Start Recycling Quiz (`StartScreen` -> `QuizScreen` -> `SummaryScreen`)**
   - No name entry required — select a mode and click **Start Quiz** to jump straight in.
   - **Standard Quiz:** 10 questions worth **10 points each** (100 points total).
   - **60-Second Mode:** Race against a 60-second countdown timer and answer as many questions as possible for **10 points each**.
   - **Eco Champion:** 15 challenging scenarios worth **10 points each** (150 points total).
   - Instant educational feedback after every question and a complete post-quiz answer review.
3. **Interactive Bin Sorting Mini-Game (`SortScreen`)**
   - Drag-and-drop (and tap-to-sort for touchscreens) everyday household items into the **Blue (Paper)**, **Brown (Glass)**, **Orange (Plastic & Metal)**, and **General Waste** bins.
4. **3R Bin Reference Guide (`GuideScreen`)**
   - Clear do's and don'ts for each Malaysian 3R bin, including e-waste and cooking oil reminders.
5. **Coordinator Admin Panel (`AdminScreen`)**
   - View the full 20-question bilingual bank and reset local custom settings.

## Running Locally

Because the app uses native ES modules (`<script type="module">`), serve the folder using any static HTTP server:

```bash
# Python 3
python3 -m http.server 8080

# Or Node / npx
npx serve .
```

Then open `http://localhost:8080` in your browser.
