# Next Desk Frontend

Guest-facing frontend for Next Desk built with Next.js App Router, React, TypeScript, and Tailwind CSS.

## Setup

1. Install dependencies

```bash
npm install
```

2. Create the local env file

```bash
cp .env.example .env.local
```

3. Configure the backend connection

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:5000/api
```

4. Start the app

```bash
npm run dev
```

5. Open `/login` and sign in with a manager account from the backend.

## Important Backend Assumptions

- The current backend routes are manager-protected.
- There is no guest-public availability search endpoint that returns room type cards directly.
- There is no guest-public lookup endpoint for `reservationCode + email` or `reservationCode + phone`.
- There is no guest-public cancellation endpoint by reservation code.

Because of that, this frontend uses the live backend through a service layer plus a persisted manager login token stored in the browser after `/auth/login`. That keeps the UI real and integrated while isolating the missing guest-public backend requirements cleanly.
