# Project Documentation — InteractUp Reimagined

## 1. Concept
The redesign positions InteractUp as a connected youth growth ecosystem rather than a conventional information-heavy NGO website. The central promise is: **Find your voice. Build your future. Grow together.**

## 2. Audience and information architecture
The homepage gives four clear entry points:
- Students: campus communities, communication, competitions and practical skills.
- Working professionals: cross-domain networking and collaboration.
- Builders: startup exploration, pitching and execution.
- Community explorers: peer connection, social initiatives and global exchange.

The program section groups initiatives into Voice & Expression, Skills & Careers, Startups & Execution, and Community & Global. This reduces the effort required to understand a broad ecosystem.

## 3. Key experience features
1. **Journey cards:** audience-led navigation for three major user groups.
2. **Speaker Booth:** a 30-second timed prompt exercise to encourage low-pressure speaking practice. It runs locally in the browser and does not record audio.
3. **Program tabs:** interactive category switching keeps the page compact while allowing users to explore multiple initiative types.
4. **Find Your Circle:** a short client-side recommender suggests a relevant starting point based on a visitor's current chapter.
5. **Impact section:** surfaces community scale and reach figures shown on InteractUp's public website at the time of research.

6. **Audience switcher:** one page serves Students, Colleges, Companies and Communities with tailored value points.
7. **Interactive hero:** a canvas "network" of connected nodes reacts to the cursor, symbolising community.
8. **3D tilt cards, scroll reveals, animated counters, scroll progress bar, light/dark theme toggle.**
9. **Partnership Brief builder:** colleges/companies generate a ready-to-send brief (copy to clipboard) — a genuinely useful tool for InteractUp's partner pipeline.

10. **Interactive 3D globe:** a real 3D network sphere (perspective projection, depth shading, drag-to-rotate) built from scratch on HTML canvas, with no external 3D library, so it loads fast and works offline.

## 4. Design decisions
- Dark navy background communicates focus and gives the aqua accent strong contrast.
- Space Grotesk is used for expressive display headings; DM Sans supports readable body text.
- Cards, labels and numbered sections create a clear scanning hierarchy.
- Responsive breakpoints adapt navigation, cards and layouts to mobile screens.
- Reduced-motion preference is respected.

## 5. Technology
HTML5, CSS3 and vanilla JavaScript. Google Fonts are loaded from the Google Fonts CDN; if unavailable, system sans-serif fallbacks are used. No framework, server, database or API key is required.

## 6. Scope and limitations
This is a front-end concept prototype. It does not include authentication, member database, real event booking, application submission, admin dashboard, live announcements or AI speech analysis. The speaker booth is a countdown timer only. These features would require approved APIs, backend development, privacy/security review and organiser-provided data.

## 7. Testing
Recommended manual checks:
- Desktop: Chrome / Edge at 1440px and 1280px.
- Mobile: Chrome at 390px and 360px widths.
- Keyboard: tab through navigation, buttons and controls.
- Interactions: all four program tabs, speaker timer, prompt shuffle, pathway finder and reset.
- Deployment: open the live URL in an incognito/private window.

## 8. Public reference
InteractUp public website: https://www.interactup.in/  
Hackathon listing: https://unstop.com/competitions/interactup-nexus-national-hackathon  
The redesign is an independent student concept and should not be represented as an official site.
