# Iron Log — Fitness App Client

A small Vue 3 (Vite) client for the [fitnessAPI-Mag-abo](https://github.com/JCM-26/fitnessAPI-Mag-abo) REST API.
Register, log in, and log/track workouts (add, edit, delete, toggle pending/completed) — with
[Notyf](https://github.com/caroso1222/notyf) toast notifications for every action and error.

## Stack

- Vue 3 (`<script setup>`, Composition API)
- Vue Router 4 (route guard redirects to `/login` when there's no token)
- Axios (with a request interceptor that attaches `Authorization: Bearer <token>`)
- Notyf (success/error toasts)
- Plain CSS, no UI framework

## Setup

1. Make sure the [fitnessAPI-Mag-abo](https://github.com/JCM-26/fitnessAPI-Mag-abo) server is running
   somewhere (locally or deployed).
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy the env file and point it at your API:
   ```bash
   cp .env.example .env
   # edit .env -> VITE_API_URL=http://localhost:4000
   ```
4. Run the dev server:
   ```bash
   npm run dev
   ```
5. Open the printed local URL (usually http://localhost:5173).

## How it maps to the API

| UI action                  | Endpoint                              |
| --------------------------- | -------------------------------------- |
| Register                    | `POST /users/register`                 |
| Log in                      | `POST /users/login` → stores the JWT   |
| Load workout list           | `GET /workouts/getMyWorkouts`          |
| Log a workout               | `POST /workouts/addWorkout`            |
| Edit a workout              | `PATCH /workouts/updateWorkout/:id`    |
| Delete a workout             | `DELETE /workouts/deleteWorkout/:id`   |
| Toggle pending/completed    | `PATCH /workouts/completeWorkoutStatus/:id` |

The JWT returned from login is stored in `localStorage` and attached to every `/workouts` request
automatically by the Axios interceptor in `src/api/http.js`. Logging out just clears it.

Since the API has no "get profile" endpoint, the first name entered at registration is kept in
`localStorage` locally (per email) purely so the top bar can say "Hey, `<name>`" after login —
it's cosmetic only and not required for the app to function.

## Project structure

```
src/
├── api/
│   ├── http.js         # axios instance + auth header interceptor
│   └── workouts.js      # workout endpoint calls
├── components/
│   └── WorkoutCard.vue  # single workout row: toggle, edit, delete
├── router/
│   └── index.js         # routes + auth guard
├── store/
│   └── auth.js          # small reactive auth store (token/user in localStorage)
├── utils/
│   └── notyf.js         # shared Notyf instance + helpers
├── views/
│   ├── LoginView.vue
│   ├── RegisterView.vue
│   └── WorkoutsView.vue
├── App.vue
├── main.js
└── style.css
```

## Notes

- All error responses from the API (400/401/403/404/409/500) are caught and shown as Notyf error
  toasts using the server's `message` field when present.
- Workout IDs always come from the URL, never the request body, matching what the API expects.
