# Constraints — We do it 4 less llc spec preview

This document is the source of truth for the live website preview of **We do it 4 less llc**. Every requirement below is numbered. Implementation, QA, and publish steps must satisfy these constraints.

## 1. Verified business facts (strict)

Use only the facts listed here. Do not invent, infer, or embellish any business detail.

1.1. Business name: We do it 4 less llc
1.2. Trade: Local Landscaping & Yard Cleanup
1.3. Address: 10904 120th Street East, Puyallup, WA 98374
1.4. Phone display: (971) 340-3922
1.5. Phone link: `tel:+19713403922`
1.6. Directory ratings:
   - 5.0 / 5 from 34 reviews (BestProsInTown)
   - 5.0 / 5 from 37 Yelp reviews (via Yahoo listing)
1.7. Social: Facebook — https://www.facebook.com/wedoit4less.llc/
1.8. Service and reputation highlights: small family-owned yard cleanup and landscaping business; verified reviews mention clearing overgrowth, mulch, and gravel work.
1.9. Public email: none found. Do not invent or display an email address.
1.10. Do not invent fake customer testimonials, fake reviewer names, license or bond numbers, years in business, business hours, or pricing.
1.11. Summarize verified reputation and services honestly.

## 2. Numbered product requirements

2.1. Create this `CONSTRAINTS.md` file in the project root before writing site code.
2.2. Editorial local-trade aesthetic: lawn, hedge, soil, mulch, gravel, and plaster colors; sans-serif hierarchy; generous whitespace; no neon, glow, invented logo marks, eyebrow labels, pill badges, or identical card trios.
2.3. Sticky top header with:
   - We do it 4 less llc branding
   - Navigation links to on-page sections, near 16px
   - Prominent click-to-call control labeled `(971) 340-3922`
2.4. Sticky mobile bottom action bar with:
   - `Call (971) 340-3922` linking to `tel:+19713403922`
   - `Open estimate form` linking to the estimate form
2.5. Hero section targeting Puyallup homeowners with:
   - One dominant headline: yard cleanup and landscaping in Puyallup
   - At most one short plain-language paragraph
   - Verified 5.0 / 5 ratings citing 34 BestProsInTown reviews and 37 Yelp reviews, shown as plain text
   - `Call the business` and `Open estimate form` CTAs
2.6. Services section covering only verified work:
   - Yard Cleanup & Overgrowth Clearing
   - Mulch Installation
   - Gravel Work & Outdoor Refresh
   - No invented prices
2.7. Family-Owned & 5-Star Reputation section highlighting:
   - Small family-owned Puyallup approach
   - Verified 5.0-star ratings across BestProsInTown and Yelp
   - Reliable yard cleanup, overgrowth clearing, mulch, and gravel work
   - No fake quotes or reviewer names
2.8. Interactive estimate preview form with fields:
   - Name
   - Phone
   - Project Type dropdown
   - Yard Details
2.9. Form uses client-side validation for invalid or missing inputs.
2.10. Successful submit shows a clear confirmation message that displays `(971) 340-3922` and invites the visitor to call directly.
2.11. Form is pure client-side preview state. It must not issue backend, email, or third-party submit requests. The submit button reads `Preview estimate request`. A plain disclosure beside the button tells visitors to call `(971) 340-3922`. The button must not say Send or imply that a message was emailed.
2.12. Contact & Service Area section with:
   - Verified address: 10904 120th Street East, Puyallup, WA 98374
   - Click-to-call phone
   - Puyallup & Pierce County service area note
   - External Facebook link
2.13. Subtle footer note, exact text: `Live website preview prepared by Local Web Studio — ready to customize and launch on your domain.`
2.14. Site is mobile-ready and usable at 390×844 and 1280×800.
2.15. All icons and graphics are inline SVG or local assets. No external image hotlinks.
2.16. Zero `TODO`, `FIXME`, or placeholder copy in shipped UI or source intended for visitors.
2.17. External links open in a new tab with `rel="noopener noreferrer"`.
2.18. Click-to-call controls use `tel:+19713403922`.
2.19. Page title and meta description use only verified facts.
2.20. Keyboard users can reach navigation, CTAs, form fields, and footer links. Focus states are visible.
2.21. Color contrast meets WCAG AA for body text and primary buttons.
2.22. `prefers-reduced-motion` disables non-essential animation.
2.23. A focus-visible skip link at the top of the document reads `Skip to main content` and points to `<main id="main-content">`.
2.24. Sticky header and mobile action bar do not obscure focused controls or jumped sections. Use `scroll-padding-top`, `scroll-padding-bottom`, and matching `scroll-margin`.
2.25. Text contrast is at least 4.5:1 for normal text and 3:1 for large text. Focus rings are 2–4px and remain visible on light, hedge, and clay surfaces.
2.26. Heading order stays sequential (`h1` then `h2` then `h3`). Every form field has an explicit `<label for="...">`. Decorative graphics use `aria-hidden="true"`.
2.27. Interactive links, buttons, social links, and form controls have at least a 44×44 CSS pixel hit target and at least 8px spacing between adjacent targets.
2.28. Buttons and links use `touch-action: manipulation`.
2.29. The sticky mobile bottom bar includes `env(safe-area-inset-bottom)` padding, and the page reserves matching bottom space so footer links stay reachable.
2.30. Body text and form inputs, selects, and textareas are at least 16px on mobile. Prose line length stays within 60–75 characters where the layout allows. Prefer `dvh` over `100vh`.
2.31. Inline validation errors use `aria-invalid` and `aria-describedby`. The preview confirmation is announced with `aria-live="polite"`.

## 3. Out of scope

3.1. Invented email, hours, pricing, licenses, bonds, years in business, staff names, or service guarantees.
3.2. Fake testimonials, star-review quotes, reviewer names, or before/after project claims.
3.3. Backend APIs, form email delivery, CRM, analytics, maps embeds, chat widgets, or cookie banners.
3.4. Additional unverified services (tree removal, irrigation, hardscape construction, snow removal, commercial contracts, and similar).
3.5. Multi-page routing, CMS, authentication, or a database.
3.6. Google Fonts, CDNs, Unsplash, or any third-party asset request on page load.
3.7. Embedding Facebook or review-directory widgets that would create extra network requests.

## 4. Edge cases

4.1. Mobile viewport 390×844:
   - Header remains sticky and usable.
   - Mobile bottom action bar is visible and does not cover the last content after scroll padding.
   - No horizontal overflow.
   - Tap targets are at least 44×44 CSS pixels, with at least 8px between adjacent targets.
   - Body text and form controls stay at least 16px.
   - Safe-area padding keeps the bottom bar clear of the gesture area.
4.2. Desktop viewport 1280×800:
   - Header navigation is visible.
   - Mobile bottom action bar is hidden.
   - Hero, services, reputation, form, and contact sections remain readable without overflow.
4.3. Form validation:
   - Empty submit shows field-level errors and does not show the success state.
   - Name shorter than 2 characters is invalid.
   - Phone must contain 10 digits after stripping formatting; otherwise invalid.
   - Project type must be a real option, not the empty prompt.
   - Yard details shorter than 10 characters are invalid.
   - Invalid fields receive `aria-invalid="true"` and an associated error message.
4.4. Valid form submit:
   - No network request is made.
   - Confirmation names the submitted project type and displays `(971) 340-3922` as a click-to-call link.
   - Form can be reset to submit another preview request.
4.5. External links:
   - Facebook URL is exactly `https://www.facebook.com/wedoit4less.llc/`.
   - Phone links use `tel:+19713403922`.
4.6. Hash navigation from header, hero, and mobile bar lands on the correct section without hiding headings under the sticky header.
4.7. Very long yard-detail text wraps and does not overflow the layout.
4.8. Reduced-motion users still see a complete, static layout.

## 5. Concrete success criteria

5.1. `CONSTRAINTS.md` exists in the project root and lists numbered requirements, out-of-scope items, edge cases, success criteria, and a test plan.
5.2. Production build and typecheck complete with zero errors.
5.3. App serves locally and renders all required sections.
5.4. Browser QA at 390×844 and 1280×800:
   - Navigation links work.
   - Estimate form rejects invalid input and accepts valid input.
   - Zero console errors.
   - Zero failed network requests.
   - No layout overflow (`document.documentElement.scrollWidth` does not exceed viewport width).
5.5. Desktop and mobile screenshots are captured as artifacts.
5.6. Shipped files contain no `TODO`, `FIXME`, lorem ipsum, invented email, invented hours, invented prices, or invented testimonials.
5.7. After verification, the app is committed, pushed, and proposed for public publish with a local `preview_url`.

## 6. Test plan

6.1. Static checks
   - Search the repo for `TODO`, `FIXME`, `lorem`, `@`, invented hours, and dollar amounts.
   - Confirm Facebook URL, phone, address, rating counts, and footer note match this document.
6.2. Build
   - Install dependencies.
   - Run typecheck.
   - Run production build.
6.3. Serve
   - Start the production preview or static server on loopback.
   - Confirm the home page returns HTTP 200.
6.4. Desktop QA at 1280×800
   - Load `/`.
   - Confirm header branding, nav, and call button.
   - Click each nav link and confirm the target section is in view.
   - Confirm hero rating badge, services, reputation, form, contact, Facebook link, and footer note.
   - Confirm mobile bottom bar is not displayed.
   - Record console errors, failed requests, and overflow.
6.5. Mobile QA at 390×844
   - Load `/`.
   - Confirm sticky header and bottom action bar.
   - Use `Call (971) 340-3922` and `Open estimate form`.
   - Confirm no horizontal overflow and that content is not trapped under the bottom bar.
   - Record console errors, failed requests, and overflow.
6.6. Form QA
   - Submit empty form; expect visible errors and no confirmation.
   - Submit invalid phone and short details; expect field errors.
   - Submit valid name, 10-digit phone, project type, and yard details; expect confirmation with `(971) 340-3922` and no network submit.
6.7. Accessibility smoke
   - Tab to the skip link, activate it, and confirm focus moves to `#main-content`.
   - Tab through header, CTAs, form, and footer.
   - Confirm visible 2–4px focus rings, labeled form fields, `aria-invalid` / `aria-describedby` on errors, and `aria-live="polite"` on the confirmation.
   - Confirm focused controls are not fully hidden under the sticky header or mobile bar.
   - Confirm 44×44 tap targets, 16px inputs, and no horizontal overflow.
6.8. Artifacts
   - Save desktop and mobile screenshots of the loaded site.
   - Save a screenshot of form validation errors and of the success confirmation.
