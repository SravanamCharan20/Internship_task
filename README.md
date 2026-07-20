# Latto Cafe — Bootstrap 5 UI Exploration & Page Design

**Live site:** https://internship-task-lemon.vercel.app/

## Pages

- `index.html` — Home: navbar, hero, highlights, menu cards, customer review carousel, CTA, footer
- `about.html` — About & full menu, with a story section and photo
- `contact.html` — Contact info, a validated form, and a success modal


---
## Project Reflection

**How I built it**

Started from Bootstrap's own docs and Examples gallery instead of guessing
at classes. Set up the file structure and CDN links by hand, then built the
navbar from Bootstrap's official Navbar example and rewrote its content for
a cafe — a real menu dropdown, an "Order Online" button instead of the demo
search bar. Picked a concrete concept, a small cafe called Latto Cafe, so
the three pages had real content instead of lorem ipsum. Built out Home,
About, and Contact using Bootstrap's grid, cards, a carousel for reviews,
and a validated contact form with a modal. Did a full design pass afterward
to move away from a generic "Bootstrap template" look — one accent color, a
serif/sans font pairing, hairline borders instead of shadows and gradients.
Tested every page on desktop and mobile before pushing to GitHub.

**AI tools used**

Yes — I used Claude Code alongside Bootstrap's docs. I made the calls (the
cafe concept, what content goes where, the redesign once the first pass
looked too generic), and used Claude to implement, test in a live browser,
and catch bugs. No full example page was copied — components were pulled
from the docs and rebuilt with real content.

**Challenges I faced**

- Mismatched Bootstrap CDN versions (CSS on 5.3.3, JS on 5.3.8), and using
  the non-bundle JS file, so Popper wasn't loaded. Fixed by copying the
  exact CSS+JS pair from Bootstrap's Quick Start snippet so the versions
  and integrity hashes match.

**What I learned**

Bootstrap's defaults get you a working page fast, but left untouched they
look like every other Bootstrap site. The real work is a small, consistent
layer of your own CSS on top — one accent color, one font pairing, borders
instead of shadows. Also: test on mobile early, not at the end — two of the
three bugs above only showed up at a narrow width.

**Time taken:** ~1.5 hours
