# EyeSmart Vision Foundation | Project handoff

## Resume here

> Continue the EyeSmart frontend from the latest checkpoint in HANDOFF.md. Inspect the actual project files and any uncommitted changes first, since a session may have stopped mid-task. Preserve existing work, follow the approved design direction below and complete the next unfinished milestone. Verify your changes and update this file after each milestone and before stopping. Ask only about decisions that block the current work.

## Latest checkpoint · 02 · Opening screen built

- Next.js 16 App Router, strict TypeScript, Tailwind 4, Outfit and Lucide. Run npm ci then npm run dev with Node 24. If necessary set npm_config_cache=/tmp/eye-cache.
- src/app/page.tsx contains responsive navigation, hero, four categories and informational dialogs. See layout.tsx and globals.css for presentation. Temporary SVG logo and generated public/hero.webp. Booking is an informational preview only. Contact omitted pending details.
- Passed npm run lint, npm run build, npm run typecheck and Chromium checks at 320, 390, 768, 1024 and 1440px for page overflow, menus and dialogs. No full accessibility audit yet.
- Next start milestone 2. Separate interactive components from static content as the homepage grows.

## Confirmed brief

EyeSmart Vision Foundation is an optical store and eye clinic in Nigeria. English only for now. Build an original, recognisable brand experience with international polish, approachable clinical care and contemporary eyewear photography. Frontend first. An admin dashboard may follow later. Keep mock data separate from presentation for future integration.

The supplied logo has a navy background, a white eye emblem containing EyeSmart on the left, stacked white EyeSmart and Vision Foundation lettering on the right and a green italic tagline “The smart way to better sight...” underneath. Preserve the identity. Request the original file when needed. Use a temporary text wordmark if unavailable.

## Working design specification

The reference uses a white page, compact logo at left, centred pill navigation with a distinct active item, and a separate rounded action at right. Its inset photograph has rounded corners, a human subject on the right, large conversational white type at lower left, short supporting copy and an outlined arrow button. Adapt the composition with original Nigerian imagery and EyeSmart colours. Keep the subject clear of text, especially on mobile.

- Proposed navigation — Home, About Us, Eyewear dropdown, Eye Care, Contact. Prominent Book an Eye Exam action. Collapse the menu on small screens.
- Draft hero — “See Better. Live Brighter.” Supporting line — “Eye exams and eyewear for every stage of life.” Action — Explore Eyewear.
- Category strip — Eyeglasses, Sunglasses, Contact Lenses, Eye Exams. Support keyboard and touch navigation.
- Approximate palette — navy #0D3252, green #749C59, sage #EDF5E9, ice blue #EFF5FA, grey #F6F6F6, white #FFFFFF, ink #101828. Check contrast. Try #426B36 for green buttons with white text.
- Start with Outfit, 32px hero corners, 24px card corners, pill buttons and 24–48px desktop margins. Reduce spacing for narrow screens. Use restrained motion and respect reduced-motion preferences.
- Consider Lucide, Motion, Embla and shadcn/ui as needed. Keep interactive components small and use server components by default.

## Remaining milestones

2. Homepage sections for the clinic, services, featured frames, visit information and footer. Add team, impact and educational content when verified material is available.
3. Eyewear catalogue, filters, product details, eye care, about and contact pages. Consider local favourites and an appointment prototype. Make simulated actions clear.
4. Verify keyboard access, focus, contrast, image crops, navigation and links at 320px, 390px, tablet and desktop widths. Run lint, type checks and a production build. Record actual results. Aim for WCAG 2.2 AA and Lighthouse scores of 90+.

## Open decisions

Online checkout versus browsing for in-store visits remains undecided. Booking method, inventory, pricing, addresses, opening hours, contact details, clinician credentials and photos need confirmation. Keep these separate from confirmed facts. Do not invent testimonials, clinical claims or impact figures. Real payments, patient data collection, backend and admin work are outside this phase.

## Keeping this handoff current

Replace the latest checkpoint as work advances. Record the milestone, changed files, commands to run locally, checks passed or failed, unfinished edits, blockers and the next concrete action. Retain earlier decisions unless the user changes them. If moving to a different workspace, transfer the latest handoff, source files, lockfile and assets together. Exclude secrets, node_modules and .next.
