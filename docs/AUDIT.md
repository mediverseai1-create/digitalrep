# DigitalRep: reference audit and implementation checklist
Reference: https://www.11x.ai (audited 12 Dec 2026).

## Page inventory (sitemap: 655 URLs)
| Group | Reference count | DigitalRep plan |
|---|---|---|
| Home, platform hub, inbound, outbound, expansion | 5 | build |
| Use-case product pages | 15 | build |
| Platform feature pages | 26 | build |
| Solutions | 5 | build |
| Pricing (inbound, outbound) | 2 | build |
| About, customers, demo, security, legal | 7 | build |
| Customer case studies | 17 | 6 scenarios, labelled illustrative (no real customers yet) |
| Blog | ~95 | 6 articles |
| Guides and competitor comparisons | ~500 | 4 guides; the rest NOT built |
| Email/domain checker tools | 9 | 5 built |
| Campaign landing pages, changelog, author pages | ~30 | not built |

## Homepage section order
1 announcement bar, floating black pill header. 2 hero: headline, email form, rating row, astronaut helmet with tap-to-talk. 3 customer story strip. 4 recordings carousel (5). 5 channels (voice, follow-up, memory, objections). 6 train like a rep (3 cards). 7 improvement loop (4 cards). 8 analytics dashboard mock + 3 notes. 9 results (stats and quotes). 10 integrations, trust, backers. 11 dark launch CTA. 12 ruled footer. Sticky bottom CTA pill.

## Design tokens
Accent #c64a2a, ink #12110d, muted #6f6a64, backgrounds #f8f4f2 / #f0ece9 / #faf8f6, hero #f4e5dd. Font ES Allianz (commercial; substitute Schibsted Grotesk). H1 65px/500/-0.045em, H2 40px/500/-0.03em. Radii: pill, 24px, 20px.

## Product
Voice sales agent: configure playbook, voice, guardrails; train on documents; test conversations; review and coach calls; analytics; integrations; do-not-call list.

## Pricing
Inbound and outbound pages, Growth / Pro / Enterprise, comparison table, FAQ.

## Honesty rules (deliberate departures)
No invented testimonials, customer logos, ratings, certifications or investors. Phone, SMS and WhatsApp delivery need a telephony provider and are marked "Planned".

## Checklist
- [ ] Design system, header, footer, home
- [ ] Templated product/platform/solution pages
- [ ] Pricing, company, content, legal, tools
- [ ] Auth, schema with RLS, dashboard, AI test calls, billing
- [ ] Production build, visual comparison (desktop and mobile)
- [ ] Live test with real Supabase + Gemini keys
- [ ] Commit and push
