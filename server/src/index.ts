import express from 'express';
import { createClient } from 'redis';

const app = express();
app.use(express.json());

// Initialize Redis client for standard commands
const redisClient = createClient({ url: 'redis://localhost:6373' });

// A connection in subscriber mode can't also run GET/SET 
// so listening for key expiration events gets its own client
const subscriberClient = redisClient.duplicate();

// open TCP network connection btwn Node and Redis server instance
await redisClient.connect();
await subscriberClient.connect();

// Enable Redis keyspace notifications for expired events
// instructs Redis to emit expirations events (Ex) when keys time out
// default behavior is silent upon key expiration
// E (Keyevent events) x (expired events, died due to their TTL)
await redisClient.configSet('notify-keyspace-events', 'Ex');

// SEAT HOLD EXPIRATION
const LOCK_DURATION_MS = 600000; // 10 minutes

// app.post('/api/seats/lock', async (req, res) => {})

// app.post('/api/seats/unlock', async (req, res) => {})

// app.post('/api/seats/checkout', async (req, res) => {})

/* Redis Expiration Listener */
// subscriberClient.subscribe();


const port = Number(process.env.PORT ?? 4000);

app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`);
});

