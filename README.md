# fishleads

fishleads is an AI WhatsApp receptionist for local businesses such as clinics, gyms, salons, and service providers. It helps businesses recover missed calls, answer enquiries instantly, qualify leads, check calendar availability, book appointments, take secure payments, and send follow-up reminders automatically.

## Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Supabase PostgreSQL
- Groq API with Llama 3
- Meta WhatsApp Cloud API
- Twilio Voice
- Google Calendar API
- PhonePe Payment Gateway

## Local development

1. Install dependencies:
   npm install
2. Copy environment variables:
   cp .env.example .env.local
3. Start the dev server:
   npm run dev

## Serverless-friendly architecture

- API routes live under src/app/api/
- Business logic is kept stateless and environment-driven
- Payloads use TypeScript interfaces for request and response validation
- No heavy runtime dependencies are required for basic Vercel deployment

## Notes

This repository includes the product landing page and a starter serverless API layer for the WhatsApp, appointment, payment, and AI lead flows.
