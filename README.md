# Seat Locker (WIP)

A small demo of temporary seat reservations for ticketing, the "hold this seat for 10 minutes while you check out" pattern.

When a patron picks a seat, it is locked for them. If they don't check out in time, the lock expires and the seat is released for others. The aim is to prevent two people from buying the same seat without leaving seats stuck as unavailable forever.

## How it works

- **Lock**: picking a seat holds it for 10 minutes. Picking a different seat releases the first one.
- **Expire**: seat locks are Redis keys with a TTL. The server listens for Redis key-expiration events to release seats automatically.
- **Checkout**: completing checkout turns the hold into a purchase.

## Stack

- **Client**: React, TypeScript and Vite (`client/`)
- **Server**: Node, Express and TypeScript (`server/`)
- **Store**: Redis, run in Docker (`docker-compose.yml`)

## Running it

Requires Node, pnpm and Docker.

```bash
pnpm install
pnpm dev
```

`pnpm dev` starts Redis (host port 6373), the API (port 4000, or `PORT`) and the Vite dev server together.

## Status

Work in progress. The seat map UI and the Redis and expiration setup are in place. The `lock`, `unlock` and `checkout` API routes aren't built yet; the client UI is a local mock.
