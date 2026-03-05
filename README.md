# Bioreality Tool

Map your biosystems journey - part of the #mybioreality campaign for Human Biosystems Protection.

## Quick Start

```bash
# Install dependencies
npm install

# Run locally
npm run dev
```

Opens at http://localhost:5173

## Build for Production

```bash
npm run build
```

Output in `dist/` folder - deploy to Vercel, Netlify, or any static host.

## Backend Integration

The "Share to Lab OLE" button needs a POST endpoint. See `DEV-BRIEF.md` for details.

In `src/BiorealityTool.jsx`, find the `handleShare` function and add your endpoint:

```javascript
const handleShare = async () => {
  const payload = {
    id: crypto.randomUUID(),
    created_at: new Date().toISOString(),
    long_covid_tagged: lcBadge,
    events: events.map(e => ({
      year: e.year,
      label: e.label,
      before: e.before,
      during: e.during,
      after: e.after,
      systems: Object.keys(e.systems).filter(s => e.systems[s])
    }))
  };
  
  await fetch('YOUR_ENDPOINT_URL', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  
  setShared(true);
  setShowShareDialog(false);
};
```

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- SVG for graphs (no chart library needed)

## Campaign

Part of Human Biosystems Protection: protecthumanbiosystems.world
