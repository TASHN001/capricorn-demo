# Capricorn Tours Demo — Setup Guide

## Quick Start (No Supabase needed)
The demos run entirely on local state — no Supabase connection required.

```bash
cd capricorn-demos
npm install
npm run dev
```

Open: http://localhost:5174

## Demo URLs
| Demo | URL | Works Offline? |
|---|---|---|
| Landing Page | http://localhost:5174 | Yes |
| WhatsApp Bot | http://localhost:5174/#bot | Yes — no Supabase needed |
| CRM | http://localhost:5174/#crm | Yes — uses local state |
| Lead Pipeline | http://localhost:5174/#leads | Yes — uses local state |

## Supabase Setup (Optional — for production use)

### 1. Create Supabase Project
- Go to supabase.com → New Project → Name: `capricorn-demos`

### 2. Run Schema
In the Supabase SQL Editor, run `supabase/migrations/001_create_ct_schema.sql`

### 3. Create Demo User
Go to Authentication > Users > Create User:
- Email: `demo@capricorn.tours`
- Password: `capricorn2024`

### 4. Seed Demo Data
Run `supabase/migrations/002_create_demo_user.sql` in the SQL Editor.

### 5. Add Environment Variables
Create a `.env` file:
```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

## Deploy to Vercel
1. Push to GitHub
2. Import in Vercel
3. Add the two env vars above
4. Deploy

## Meeting Demo Script

### Open: Landing Page
"I've built three tools specifically for Capricorn Tours. Let's start with the one that works right now, tonight, without you lifting a finger."

### Demo 1: WhatsApp Bot (/#bot)
1. Watch the bot greet automatically
2. Click "Book a Trip"
3. Enter your name
4. Select "Airport Transfer"
5. Pick a date/time/pickup/destination
6. Select "14–21 people" → watch the Sprinter recommendation appear
7. Click "Sounds great!" → quote card appears with ZAR price
8. Click "Confirm Booking" → booking reference generated

**Talking point:** "Right now someone calls at 10pm asking for a quote. You miss it. This handles it automatically."

### Demo 2: CRM (/#crm)
1. Show Dashboard: stats, today's trips, revenue chart
2. Click "Peninsula Tour" booking → detail panel slides in
3. Click "Generate Quote PDF" → PDF downloads with Capricorn branding
4. Click "Start Trip" → status turns amber in real time
5. Go to Clients → click Sandton Travel Agency → show booking history, R84k spend
6. Go to Drivers → show live status

**Talking point:** "Your whole operation. One screen. Replace the spreadsheet."

### Demo 3: Lead Pipeline (/#leads)
1. Show the Kanban with 10 agencies across stages
2. Click "African Travel Inc" (Meeting Booked) → show activity log
3. Click "Generate Email Template" → select Cold Intro → auto-populated
4. Click "→ Next Stage" on any card
5. Show pipeline value: R405k/month in pipeline, R24k contracted

**Talking point:** "Every agency you want to contract with, tracked here. Stop losing leads in your phone."
