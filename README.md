# PrivChat - Private Self-Destructing Chat Rooms

A real-time, private chat application with self-destructing rooms built with Next.js, Redis, and Upstash Realtime.

## Features

- Ì¥í **Private Chat Rooms**: Create secure, temporary chat rooms
- ‚ö° **Real-time Messaging**: Instant message delivery using Upstash Realtime and Redis pub/sub
- ‚è±Ô∏è **Auto-Destruct**: Rooms automatically self-destruct after 10 minutes
- Ì±• **Two-Person Limit**: Each room supports exactly 2 participants
- Ì∫Ä **No Registration**: Anonymous usernames generated automatically
- Ì≤£ **Manual Destroy**: Option to destroy room immediately

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Backend**: Elysia.js for API routes
- **Database**: Upstash Redis
- **Real-time**: Upstash Realtime (WebSocket-based)
- **Styling**: Tailwind CSS
- **Type Safety**: TypeScript with Zod validation

## How Realtime Messaging Works

### Architecture

1. **Redis Storage**: Messages are stored in Redis lists (messages:{roomId})
2. **Realtime Events**: Upstash Realtime handles WebSocket connections for instant updates
3. **Event System**: 
   - chat.message: Emitted when a new message is sent
   - chat.destroy: Emitted when a room is destroyed

### Implementation Flow

User A sends message ‚Üí API stores in Redis ‚Üí Emits realtime event ‚Üí User B receives instantly

### Key Components

#### Server-Side (src/app/api/[[...slugs]]/route.ts)
- Handles message POST requests
- Stores messages in Redis
- Emits realtime events to all connected clients

#### Client-Side (src/app/room/[roomId]/page.tsx)
- Uses useRealtime hook to subscribe to room events
- Refetches messages when chat.message event is received
- Redirects to home when chat.destroy event is received

#### Realtime Configuration (src/lib/realtime.ts)
- Defines message schema with Zod
- Creates realtime instance with Redis connection
- Exports type-safe event types

#### Provider Setup (src/components/providers.tsx)
- Wraps app with RealtimeProvider
- Configures WebSocket endpoint URL
- Integrates with React Query

## Getting Started

### Prerequisites

- Node.js 18+
- Upstash Redis account (free tier available)

### Setup

1. **Clone and install dependencies**:
npm install

2. **Configure environment variables**:

Copy .env.example to .env.local and fill in your Upstash credentials

3. **Run the development server**:
npm run dev

4. **Open the app**:
Visit http://localhost:3000

## Usage

1. Click "CREATE SECURE ROOM" to generate a new room
2. Share the URL with one other person
3. Start chatting - messages appear instantly
4. Room auto-destructs after 10 minutes or click "DESTROY NOW"

## Security Features

- **Token-based Auth**: Each user gets a unique token stored in HTTP-only cookies
- **Room Capacity**: Enforced 2-person limit
- **Auto-Expiry**: All data expires automatically after 10 minutes
- **No Persistence**: Messages are only stored temporarily in Redis

## Deploy on Vercel

1. Push your code to GitHub
2. Import project to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Upstash Redis](https://upstash.com/docs/redis)
- [Upstash Realtime](https://upstash.com/docs/realtime)
- [Elysia.js](https://elysiajs.com/)
