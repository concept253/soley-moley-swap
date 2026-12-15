# Soley Moley Swap Demo Script

Eight scenes, 45 seconds each. Total: 6 minutes. The supplied MP4 uses synthetic narration, captions, and captured website states. You can record your own narration using the same outline.

## 0:00–0:45 — Soley Moley Swap

Welcome to Soley Moley Swap, a front-end resale website for brand-name footwear. The original proposal focused on sneakers. The final scope also includes running shoes, basketball shoes, boots, sandals, loafers, clogs, hiking shoes, and dress shoes. The site helps visitors compare listings by brand, price, US size, sizing group, and condition. It is a course prototype, so the inventory and prices are examples rather than real offers. In this walkthrough, I will show the main pages, demonstrate the interactive features, review the responsive layout, and explain how the HTML, CSS, and JavaScript work together.

## 0:45–1:30 — Find a pair that fits

The Shop All Shoes page brings the sample inventory into a consistent product grid. Each card shows the brand, shoe name, style, US size, sizing group, condition, and asking price. The opening catalog contains twenty-six listings across twenty-four brands. Nike, Vans, Timberland, Birkenstock, New Balance, and other brands appear in the samples. Some listings use photographs, while others use clearly identified category illustrations. The same card layout makes comparisons easier. A visitor can open a shoe's details or save it directly from its card. All sample images are bundled with the source files, so browsing does not need an image API.

## 1:30–2:15 — Combine filters and sort results

The filters work together rather than replacing one another. In this example, selecting Timberland, Boots, and US size eleven produces one matching pair. Search also checks the shoe name, brand, and category. Other controls filter the sizing group, condition, and maximum price. The results count updates as the selections change. The sort menu supports featured order, lowest price, highest price, and newest first. If nothing matches, the page explains that no pairs were found and offers a reset button. Resetting restores the complete catalog. JavaScript uses the array filter method to combine the active conditions before rendering matching cards.

## 2:15–3:00 — Inspect details and save favorites

Selecting a product opens its details in a native dialog. The dialog shows the image, description, price, size, condition, and listing type. Image controls switch between the full view and a detail crop of the same image. The Close button and Escape key dismiss the dialog. Save buttons add or remove the item from Favorites, and their pressed state changes to show the result. The saved count updates in the navigation. Favorites remain available after a page refresh because their IDs are stored in local storage. This storage belongs to the current browser and origin. It does not create an account or sync across devices.

## 3:00–3:45 — Create a local resale listing

The List Your Pair page collects the shoe name, brand, type, sizing group, size, condition, price, description, and photo URL. The preview changes while the user enters information. The brand field suggests existing brands but also accepts a new brand. Required fields, number limits, and a description length help keep the data consistent. A custom check requires the image URL to use HTTPS. After submission, the listing is saved locally and the browser opens the catalog. Newest First brings that listing to the top. Opening a local listing also provides a delete option. No personal contact details or payments are collected.

## 3:45–4:30 — Adapt to desktop, tablet, and phone

The website uses the same HTML content at different screen widths. On desktop, the home page places the headline beside a large shoe image. The catalog shows a filter sidebar and three product columns. At tablet width, the catalog reduces to two columns. On a phone, navigation becomes an expandable menu, the home layout stacks vertically, and filters move above the results. The listing form and its preview also stack. These screenshots show real layouts at three widths, not separate mobile pages. Accessibility features include visible focus outlines, associated labels, descriptive image alternatives, reduced-motion support, and keyboard-operable buttons.

## 4:30–5:15 — How the code works

The project separates its responsibilities into a small set of files. The four HTML pages define semantic structure, headings, navigation, and form fields. Styles dot CSS defines the shared visual system and responsive rules. Data dot JS contains the sample inventory. App dot JS handles rendering, filtering, sorting, dialogs, favorites, and listings. The catalog function builds the matching array and renders the result. The persist function writes JSON to local storage inside a try and catch block. User-entered text is inserted with textContent rather than interpreted as HTML. Saved records are validated when loaded, and unavailable images use a fallback.

## 5:15–6:00 — Verification and lessons

The browser checks covered combined filtering, sorting, an empty result, dialog closing, favorites after refresh, and adding and deleting a local listing. The form correctly rejected a non-HTTPS image address. Static checks also confirmed internal file links, label associations, unique IDs, and JavaScript syntax. Responsive views were reviewed at desktop, tablet, and phone widths in Chromium. Testing on physical devices and other browser engines remains a useful final check. The project demonstrates how reusable rendering functions keep pages consistent, how local storage supports small prototypes, and why honest scope matters. Shared accounts, checkout, shipping, and authentication would require a separate backend project.
