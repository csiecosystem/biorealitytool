# Bioreality Tool - Developer Brief

## Overview
A simple web tool that lets people map their health journey over time, generating a visual graph. Users can download their graph as PNG and optionally share anonymously to a community database.

**Launch target:** Week of 3rd-7th March 2026
**Frontend:** Already built (React component)

---

## What the tool does

1. User inputs health events (year, event name, severity before/during/after, which body systems affected)
2. Tool generates an SVG line graph showing their journey
3. User can download as PNG
4. User can optionally share anonymously to Lab OLE database

---

## Backend required

### 1. Single POST endpoint
Receives anonymous journey data when user clicks "Share to Lab OLE"

### 2. Data structure
```json
{
  "id": "uuid (generated on submit)",
  "created_at": "timestamp",
  "long_covid_tagged": true/false,
  "events": [
    {
      "year": 2020,
      "label": "COVID",
      "before": "compromised",
      "during": "collapsed",
      "after": "failing",
      "systems": ["immune", "energy", "neurological"]
    }
  ]
}
```

### 3. What gets stored
- UUID (generated)
- Events array (year, label, severity levels, systems)
- Timestamp
- Long COVID tag (boolean)
- **NO personal info, NO IP logging**

### 4. Tech suggestions
- Supabase or Firebase (free tier fine for MVP)
- Single table
- No auth required

---

## Not needed for MVP
- User accounts
- Editing after submission
- Gallery/public view (Phase 2)
- Analytics

---

## Frontend integration
The React component is ready. Just needs:
- Endpoint URL
- Confirmation response on successful POST

---

## Estimated hours
5-8 hours for someone familiar with Supabase/Firebase

---

## Contact
Cat - CSI Ecosystem
Part of Human Biosystems Protection campaign
protecthumanbiosystems.world
