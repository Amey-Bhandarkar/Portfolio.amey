# Amey Manoj Bhandarkar — Portfolio

A personal portfolio website for Amey Manoj Bhandarkar, a B.Tech Computer Science & Engineering (Cyber Security) student. The site features a futuristic Robotics + AI + Cyber Security aesthetic with dark glass UI, neon accents, and interactive animations.

## Tech Stack

- **HTML5** — semantic structure
- **CSS3** — custom properties, animations, glassmorphism, CSS Grid
- **Vanilla JavaScript** — Canvas particle system, Intersection Observer, typing effect
- **Google Fonts** — Orbitron, Rajdhani, Share Tech Mono
- **Netlify** — static hosting

## Sections

1. Hero — animated particle canvas, HUD corners, typing role titles, profile hex frame
2. About — professional summary, KPIs, learning journey timeline
3. Skills — 7 technology cards with animated progress bars
4. Projects — Stopwatch App, Calculator App with SVG thumbnails
5. Education — GH Raisoni College, B.Tech CSE Cyber Security details
6. Leadership — Club Committee Treasurer role
7. Certifications — Python Programming Certification
8. Contact — Email, LinkedIn, GitHub, Phone cards

## Notable Features

- **Loading boot sequence** with progress bar and log lines
- **Canvas particle system** with networked nodes
- **Typing animation** cycling through 5 role titles
- **Scroll reveal** via Intersection Observer (no libraries)
- **HUD live clock** with seconds in the hero section
- **Robot assistant** in corner with quick-nav tooltip
- **Scroll progress bar** at top of viewport
- **Back-to-top button** with smooth scroll
- **Responsive** — works on desktop, tablet, and mobile

## Running Locally

```bash
# Using Netlify Dev (recommended)
netlify dev --port 8889

# Or any static server
npx serve .
python3 -m http.server 3000
```

Open `http://localhost:8889` (or chosen port) in your browser.

## Customisation

Update contact details in `index.html`:
- Email in the `href="mailto:..."` and display text of the email contact card
- LinkedIn and GitHub URLs in the respective contact cards
- Phone number in the phone contact card

To replace the profile image placeholder, swap the SVG inside `.profile-hex-wrap` with an `<image>` tag referencing your photo.
