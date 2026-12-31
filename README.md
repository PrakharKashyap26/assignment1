# Prakhar Kashyap — Resume + Bio-data Portfolio

A standalone, responsive multi-page college portfolio for Prakhar Kashyap, a 3rd-year / 5th-semester B.E./B.Tech CSE student at Bangalore Institute of Technology (BIT), Bengaluru.

## Pages

- `index.html` — home, academic snapshot, profile photo, and quick navigation
- `resume.html` — ATS-clean print-ready resume, print button, PDF embed/download
- `biodata.html` — structured academic/personal Bio-data table
- `academics.html` — coursework, semester progression, CGPA standing, and lab/exam focus
- `projects.html` — academic CS projects and hackathon work
- `leadership.html` — former VP role at OSCode-BIT and campus technical activities
- `resume.html` — resume PDF viewer/download page and regeneration note
- `contact.html` — academic/internship contact links and copyable handles

Shared files:

- `assets/style.css` — responsive layout, navigation, cards, and print styling
- `assets/script.js` — jQuery-enhanced/native-fallback mobile navigation, active state, copy helper, project filters/expansion, and page transitions
- jQuery 3.7.1 loads from CDN with a clean unavailable fallback check

## Local preview

From the project folder:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000/index.html`.

## Cloud hosting

The intended GitHub Pages URL for the new public repository is:

`https://prakharkashyap26.github.io/resume-biodata-portfolio/`

After creating the repository and enabling Pages from `main` / root, verify the URL and subpages.

## Assets

Included profile photo:

- `assets/casual1.png` — profile photo

Add this file before publishing:

- `assets/Prakhar_Kashyap_Resume.pdf` — final resume PDF

The project intentionally keeps these assets unignored so they can be committed.
