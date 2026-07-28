# Digital Twin Studios Reference Rebuild

## Goal

Rebuild the Digital Twin Studios homepage to closely follow the structure, visual rhythm, and BIM-service presentation style of `https://paviliusbim.com/`, while keeping original Digital Twin Studios branding and legally safe, original content.

## Source Boundary

- The reference URL is used for UI structure and visual direction.
- Do not copy proprietary text, logos, images, icons, or brand identity from the reference website.
- Use Digital Twin Studios content, service names, imagery, and SEO metadata.

## Reference Structure To Match

1. Header with logo, compact navigation, and contact CTA.
2. Large BIM service hero with headline, short description, and hero image.
3. Trusted-by client logo/name strip.
4. BIM service grid with image cards and `View Details` actions.
5. Horizontal BIM keyword marquee.
6. Success metrics and business-growth section.
7. About/why-us split with image and feature highlights.
8. Process/workflow cards.
9. Case studies/project cards.
10. FAQ accordion.
11. Contact CTA and footer.

## Current Implementation Status

- Header/hero rebuilt in the reference-style light BIM service layout.
- Trusted client row added.
- Service card grid added with image, service title, copy, and detail CTA.
- Keyword marquee added.
- Metrics and growth section added.
- About/highlight split added.
- Process cards added.
- Project/case study cards added.
- FAQ section added.
- Contact/footer rebuilt.

## Cleanup Tasks

- Keep one planning document only: this file.
- Remove unused planning files: `PRD.md`, `TRD.md`.
- Remove unused data fields from `lib/landing-data.ts`.
- Keep reusable SEO config in `lib/seo.ts`.
- Keep `robots.ts`, `sitemap.ts`, and `next.config.ts` production-ready.

## Next Steps

1. Add final business details: real email, phone, address, social links.
2. Replace placeholder client names with real partner/client logos if available.
3. Replace stock imagery with project-specific images if available.
4. Add individual service pages only if required.
5. Run visual review in browser after the next approved dev-server run.
