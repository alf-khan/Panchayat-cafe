# Panchayat Pramukh Cafe — website starter

A responsive, static restaurant showcase website built with **separate HTML, CSS and JavaScript files**.

## Files

- `index.html` — page structure and content sections
- `styles.css` — colours, typography, layout, responsive rules and animations
- `script.js` — menu data, category filters, mobile navigation and scroll effects
- `assets/` — hero poster, cafe photos and transparent menu visuals

## Preview locally

1. Unzip the project folder if needed.
2. Open `index.html` in a modern browser.
3. For the most reliable preview, run a local static server from this folder:

   ```bash
   python -m http.server 8000
   ```

4. Visit `http://localhost:8000`.

No build step or framework is required.

## Customise the menu

Open `script.js` and edit the `menuItems` array. Each item has:

- `name`
- `category` (`food` or `drinks`)
- `label`
- `description`
- `price`
- `image` (path inside `assets/`)
- `alt`

To add a new item, copy one object in the array and change its values. The page automatically lays out three cards per row on desktop and adapts to smaller screens.

## Replace photographs

Replace an image in `assets/` while keeping the same filename, or update its path in `script.js` / `index.html`.

- `panchayat-hero.webp` — the supplied Panchayat Pramukh Cafe poster used as the full-screen landing-page background
- `ambience-seating.jpg`, `ambience-dining.jpg`, `ambience-tables.jpg` — cafe ambience/gallery photos cropped from the supplied Google Maps screenshot
- `chilli-potato.png`, `fried-rice.png`, `anjeer-shake.png`, `masala-sting-mojito.png`, `veggie-wrap.png`, `cheese-garlic-bread.png` — transparent food/drink cutout-style demo visuals generated for the menu layout

**Before publishing:** replace the generated menu visuals with the cafe's approved, accurate product photographs (ideally photographed and background-removed), and replace the ambience crops with original high-resolution cafe photographs. The menu photo and screenshots are reference material, not a substitute for final brand-approved assets.

## Details to confirm before publishing

- Confirm every menu price; prices were transcribed from the menu screenshots supplied in the conversation. The Chilli Potato price was not visible, so the demo says `Confirm price`.
- Confirm the cafe's current address, opening hours and phone number.
- The Google Maps embed currently uses the coordinates visible in the supplied Maps screenshot (`26.8053137, 83.3938388`). Confirm they point to the correct cafe before launch.
- Add the cafe's real Instagram/social links if required.
- Confirm the final brand tagline and copy with the owner.

## Design behaviour

- The landing page uses the complete supplied poster as a viewport-height background.
- Scrolling reveals a deep coffee-colour site background, then a three-image ambience row, menu grid, story section and location section.
- The menu has working `All favourites`, `Food` and `Drinks` filters.
- The header changes from transparent to a solid background after scrolling.
- Mobile navigation and responsive layouts are included.
