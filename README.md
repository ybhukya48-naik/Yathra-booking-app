# TGSRTC WhatsApp Bot - Backend (Yakub + Sumanth Scope)

This implementation delivers the first development scope for two owners:

- Yakub: WhatsApp API webhook and chatbot conversation handling
- Sumanth: TSRTC bus data and live tracking APIs

## What Is Implemented

- Express backend with security middleware (`helmet`, `cors`, simple rate-limiter)
- PostgreSQL + Sequelize models (`User`, `Bus`, `Booking`, `Ticket`)
- WhatsApp webhook verify + inbound message handling
- Chatbot flows: `Book`, `Track`, `Pass`
- Bus data APIs and seeded sample buses
- Booking APIs with PNR generation
- Digital ticket generation with encrypted payload + QR code data URL
- Admin APIs for dashboard and bus CRUD (basic)

## Quick Start

1. Install dependencies

```bash
npm install
```

2. Configure environment

```bash
copy .env.example .env
```

3. Ensure PostgreSQL is running and DB exists

```bash
createdb tgsrtc_bot
```

4. Start server

```bash
npm run dev
```

Server: `http://localhost:3000`

## Key Endpoints

- `GET /health`
- `GET /api/webhook` (Meta webhook verification)
- `POST /api/webhook` (Meta webhook events)
- `POST /api/bookings`
- `GET /api/bookings/:pnr`
- `PUT /api/bookings/:bookingId/cancel`
- `GET /api/tracking/bus/:busNumber`
- `GET /api/tracking/booking/:pnr`
- `GET /api/admin/dashboard`
- `GET /api/admin/buses`
- `POST /api/admin/buses`

## Example Booking Payload

```json
{
  "userId": "<uuid>",
  "busId": "<uuid>",
  "seatNumbers": ["1A", "2B"],
  "journeyDate": "2026-04-15",
  "totalFare": 700
}
```

## Notes

- Outbound WhatsApp send-message call is left as a placeholder in `src/routes/webhook.js`.
- For production, use migrations instead of `sequelize.sync({ alter: true })`.
- Replace in-memory session/rate-limiter with Redis for scale.
