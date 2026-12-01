# Anas & Ayesha Wedding Invitation

Build a premium, animated, mobile-first (9:16) wedding invitation website for ONE combined invitation that contains BOTH the Nikah and the Walima. Single route "/" only. No guest-name feature, no landing page, no extra pages. React + Vite + TanStack Start + Tailwind + Framer Motion. Keep all copy/event data in src/config.ts and scene timings in SCENE_DURATIONS there.

DESIGN (strict): deep navy night background, gold + white accents, soft fairy/string lights across the top, realistic white flower clusters (roses, peonies, baby's breath, greenery) in the top-left and top-right corners (draw as rich layered SVG, or accept /flowers-tl.png and /flowers-tr.png if present), elegant gold script for names (Great Vibes for script, Playfair Display italic for the names and the A&A monogram), serif body (Cormorant Garamond), Arabic in Amiri. Premium, calm, cinematic, no clutter. Everything must fit a phone screen without scroll, centered, with safe-area padding.

COVER (scene 0): a vellum/translucent envelope with a gold ribbon and bow tied across it, and a round BLACK wax-style seal with gold "A&A" in the center. Small caps text under it: "TAP THE SEAL". The seal itself is the ONLY button (no other button). On tap: music starts, a beautiful FLOWER RAIN falls (white petals and small flowers, 4 to 5 seconds), the ribbon unties and the bow loosens, the envelope flap opens with a smooth professional 3D animation, then the cover fades out and the story starts automatically. Tapping the A&A monogram later in the story triggers flower rain again.

STORY (auto-plays after seal tap, no manual taps needed; scenes cross-fade; last scene stays). Durations in ms: scene1 3000, scene2 3000, scene3 4000, scene4 4000, scene5 4500, scene6 4500, scene7 4500, scene8 4500, scene9 4500, scene10 null (stays). Text reveals are fast (stagger 0.2s, items 0.6s, script names use a left-to-right clip reveal ~1.2s with soft gold glow).
1. Arabic "السلام عليكم" + script "Assalamualaikum".
2. Arabic Bismillah "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ" + italic "In the name of Allah, The Most Gracious and The Most Merciful" + the A&A monogram (tappable, flower rain).
3. "With the blessings of" (small italic), gold divider, "LATE. ARIF NISAR QURESHI" (bold caps, white), then "Request the honor of your presence and blessings to celebrate the wedding ceremony of their beloved son."
4. Names: script "Anas Qureshi" / "(S/O. Late Arif Nisar Qureshi)" / animated gold heart with "Weds" / script "Ayesha Shaikh" / "(D/O. Mr. Subhani Shaikh)". Heart springs in, then heartbeat.
5. Arabic "إِنْ شَاءَ ٱللَّهُ" + big gold script "Nikah", animated divider, then rows sliding in: calendar icon "Saturday, 19th December 2026", clock icon "At 7:30 PM, After Namaz-E-Magrib", pin icon "KINJAL WEDDING LAWN" (bold caps) + "Opp. Mek Company, Mumbra".
6. Arabic "إِنْ شَاءَ ٱللَّهُ" + big gold script "Walima", animated divider, rows: "Monday, 21st December 2026", "At 7:30 PM", pin icon "DECENT HALL" (bold caps), below it "RETIBUNDER NO.1" (regular caps, smaller), below that "Opp. Rana Bungalow Road, Bypass Bridge Start, Mumbra".
7. "Save the Date": script heading, "2026 · DECEMBER", a December 2026 calendar grid (Su–Sa, Dec 1 is Tuesday) where BOTH 19 and 21 are gold and bold, each with a gold heart outline that draws itself (pathLength) and then heartbeats. Small labels under the grid: "19 Nikah · 21 Walima".
8. "BARAKALLAH" (bold, letter-spaced), script "Dua for Marriage", Arabic "بَارَكَ ٱللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ", italic "Barakallahu lakuma wa baraka 'alaykuma wa jama'a baynakuma fi khayr.", then "May Allah bless you both and shower His blessings upon you and may He unite you both in goodness."
9. "Best Compliments From" (gold caps) + script "All Relative & Friends" + phone link "+91 84529 59229" (tel:+918452959229).
10. FINAL scene (stays): short heading "Join us for both celebrations", then two compact event cards side by side or stacked (Nikah and Walima, each with date, time and place name) and buttons in a 2x3 grid: "Nikah Map", "Walima Map", "Nikah Calendar", "Walima Calendar", "Call", "Replay". Gold shimmer on primary buttons. 
- Walima Map URL: https://maps.app.goo.gl/3zifQanA792FVm2AA?g_st=iw
- Nikah Map URL: https://www.google.com/maps/search/?api=1&query=Kinjal+Wedding+Lawn+Mumbra
- Calendar buttons download a .ics file each: Nikah 2026-12-19T19:30:00+05:30 to 22:30 at "Kinjal Wedding Lawn, Opp. Mek Company, Mumbra"; Walima 2026-12-21T19:30:00+05:30 to 22:30 at "Decent Hall, Retibunder No.1, Opp. Rana Bungalow Road, Bypass Bridge Start, Mumbra".
- Replay returns to the cover.

MUSIC: look for /music.mp3 in public; if it exists play it (loop) on seal tap; add a small round mute/unmute icon button (top-right, subtle gold) that appears after opening. If the file is missing, fail silently with no errors.

SEO / SHARING (important for WhatsApp preview): in the route head() set title "Anas & Ayesha – Nikah & Walima Invitation", description "With the blessings of Late. Arif Nisar Qureshi — Nikah: Sat 19 Dec 2026 · Walima: Mon 21 Dec 2026, Mumbra", og:title, og:description, og:type website, twitter:card summary_large_image. Do NOT set og:url or a canonical link. Server-side rendered meta tags.

QUALITY: respect prefers-reduced-motion, 44px minimum tap targets, no horizontal scroll, text never overflows on 360x640 or 390x844, no console errors. Add a few vitest tests for config data and the ICS generator. Build and tests must pass.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/5098c003-bd89-4dc7-94ae-04bd9de62417).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
