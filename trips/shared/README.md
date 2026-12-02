# Shared itinerary engine

Node 20+; no dependencies, framework, or Netlify build changes. Generated HTML is committed; shared itinerary.js handles tabs only. The existing Santa Cruz trip.json is the complete example.

## Create a trip

1. Read ../AGENTS.md. Copy ../santa-cruz-dec-2026/trip.json to a new folder, replace destination-specific data, add an attributed cover image. Use /trips/<slug>/... for the cover URL.
2. page has title, description, brand, eyebrow, heading (trusted inline HTML for em), dek, cta, image, itineraryEyebrow and itineraryLede. Optional facts, event, alternatives, shopping and planning are trusted repository-authored HTML fragments using the example classes; footer is a fragment. Use existing classes, not custom CSS. Do not insert remote HTML, scripts or private details. To omit a fragment set it to an empty string. Shopping fragment must contain an empty ul with id shopping-list; its rows are generated.
3. Each plan has id, label, subtitle, note, optional extraLabel and days. Days are [day,date,entries]; entries are [time,title,href?,detail?,exclusive?]. Use null for skipped optional slots. Places are [id,name,description,destination,official?]. Shopping entries are [name,detail,audience]. Reservations are {place,time,status,plans}; status booked or provisional. layoutException is a documented explanation of a non-multiple-of-12 place count.
4. Run node trips/shared/build.mjs <slug> and node trips/shared/build.mjs --check. Add an article to ../index.html. Commit data, generated HTML and image in a PR. Regenerate all trips with node trips/shared/build.mjs after editing the template.

Checks: balanced place and shopping counts, audience labels, duplicate IDs, broken anchors, external link attributes, exclusive/shared activity conflicts, declared reservation consistency, cover image existence and stale generated pages. Visually verify lunch grid and responsive layout; check real-world facts separately. The optional HTML fragments intentionally retain editorial flexibility.
