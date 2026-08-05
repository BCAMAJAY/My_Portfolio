HOW TO ADD YOUR PHOTO
======================
1. Put your photo in this "assets" folder — for example: assets/profile.jpg
2. Open index.html, find <div class="hero__photo"> and replace the placeholder
   <svg>...</svg> block inside it with:

     <img src="assets/profile.jpg" alt="Ajay Maurya">

HOW TO ADD YOUR PROJECT DEMO VIDEOS (screen recordings)
==========================================================
Each project card in the Portfolio section already has a <video> tag wired up
and ready — you just need to drop in your files.

For every project, there are 2 files referenced (both optional, video matters most):
  - assets/<project-name>-demo.mp4     <- your screen recording
  - assets/<project-name>-poster.jpg   <- a thumbnail image shown before play

Example for "Royal Resortica":
  assets/royal-resortica-demo.mp4
  assets/royal-resortica-poster.jpg

Just export your screen recording as .mp4, name it exactly as shown in the
<source src="..."> tag for that project in index.html, and drop it in this
assets folder. The play button and hover-zoom already work — no code changes
needed. If a video file is missing, the colored placeholder graphic stays
visible instead (site never breaks).

All expected filenames (from index.html), so you can rename your exports to match:
  Featured:
    assets/royal-resortica-demo.mp4       + royal-resortica-poster.jpg
    assets/acevision-demo.mp4             + acevision-poster.jpg
    assets/acevision-lms-demo.mp4         + acevision-lms-poster.jpg
    assets/park-financial-demo.mp4        + park-financial-poster.jpg
    assets/excel-dashboard-demo.mp4       + excel-dashboard-poster.jpg
    assets/portfolio-demo.mp4             + portfolio-poster.jpg
  More Projects (behind "View All Projects"):
    assets/quiz-portal-demo.mp4           + quiz-portal-poster.jpg
    assets/vps-deployment-demo.mp4        + vps-deployment-poster.jpg
    assets/social-platform-demo.mp4       + social-platform-poster.jpg
    assets/fitness-gym-demo.mp4           + fitness-gym-poster.jpg
    assets/insect-catch-demo.mp4          + insect-catch-poster.jpg
    assets/food-ordering-demo.mp4         + food-ordering-poster.jpg

YOUR RESUME / CV
=================
Your resume PDF is already in this folder as:
  assets/Ajay_Maurya_Resume.pdf
The "Download CV" button in the header already links to it — nothing to do
unless you update your resume later (just replace this file, keeping the
same name, or update the href in index.html if you rename it).

CONTACT DETAILS ALREADY WIRED UP
==================================
- WhatsApp: +91 89349 30287 (wa.me links, header social icon, footer, pricing
  banner, and the Contact section all point to this number)
- Email: ajaydigitalsolutions@outlook.com (mailto: links throughout)
- Phone: +91 89349 30287 (tel: link in the Contact section — tap to call on mobile)
- LinkedIn: linkedin.com/in/ajay-maurya-9907111a2

If any of these change, search for the old value across index.html and
replace it everywhere it appears.
