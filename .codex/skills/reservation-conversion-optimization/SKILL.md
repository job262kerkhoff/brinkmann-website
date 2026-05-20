---
name: reservation-conversion-optimization
description: "Improve conversion for reservations, table bookings, event inquiries, private dining, contact forms, and phone calls on hospitality websites. Use when auditing or editing booking CTAs, reservation forms, Formspree/server actions, confirmation states, date/time/g guest fields, trust cues, large-party routing, urgent phone fallbacks, and CTA placement."
---

# Reservation Conversion Optimization

## Goal

Reduce friction between desire and booking while preserving a premium hospitality tone.

## Workflow

1. Identify all conversion paths: reservation, phone, menu-to-booking, terrace booking, event inquiry, contact.
2. Check whether each CTA matches user intent and page context.
3. Inspect forms for required fields, keyboard types, date/time constraints, confirmation copy, error fallback, and backend metadata.
4. Add trust and clarity near the action: response time, phone fallback, group threshold, address, opening hours.
5. Keep fields minimal for the booking stage; move special details to optional notes.
6. Verify submissions distinguish form intent using hidden fields or separate endpoints.

## Booking Heuristics

- Primary CTA should be stable and repeated at natural decision points.
- Last-minute guests should see a phone route.
- Large groups should be routed to event/private dining where appropriate.
- Confirmation copy should say what happens next and when.
- Error copy should offer a direct phone or email fallback.
- Do not make the form feel like a generic contact request.

## Hospitality Form Checks

- `name`, `email`, `phone`, `date`, `time`, `guests`, optional wishes.
- `type="tel"`, `type="email"`, `type="date"` where appropriate.
- Date cannot be in the past when implemented client-side.
- Backend receives subject/source/page intent.
- Submit button label matches the actual commitment level.

## Output

Return a conversion map, friction points, and specific copy/UI/form changes. When editing, verify build and form state behavior where possible.
