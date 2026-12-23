# Deploying Bharat Sanskriti (free tier)

Frontend → **Vercel**, Backend → **Render**, Database → **MongoDB Atlas** (already set up).
Total cost: **$0**. The repo includes config files (`render.yaml`, `frontend/vercel.json`) so
both platforms auto-configure themselves — you mostly just paste two secrets.

> ⚠️ **Never commit `backend/.env`** — it holds your DB password and JWT secret. It's gitignored.
> You'll paste those values into the Render dashboard instead.

---

## Prerequisites
- GitHub account with this repo pushed (`ArpanCharola/bharatSanskriti`).
- A [Render](https://render.com) account (sign up with GitHub).
- A [Vercel](https://vercel.com) account (sign up with GitHub).
- Your MongoDB Atlas cluster (already has the data).

---

## Step 1 — Atlas: allow connections from anywhere

Render's free tier doesn't give you a fixed outbound IP, so allow all:

1. MongoDB Atlas → **Security → Network Access → Add IP Address**.
2. Click **ALLOW ACCESS FROM ANYWHERE** (`0.0.0.0/0`) → **Confirm**.

(Fine for a portfolio. For tighter security later, use a paid host with a static egress IP.)

---

## Step 2 — Push to GitHub

```bash
git add .
git commit -m "Add deploy configs"
git push origin main
```

---

## Step 3 — Backend on Render (Blueprint = one click)

The repo's `render.yaml` defines the service, so Render configures it for you.

1. Render Dashboard → **New +** → **Blueprint**.
2. Select this repo → Render detects `render.yaml` → **Apply**.
3. When prompted for the two environment variables, paste the values **from your local `backend/.env`**:
   - `MONGO_URI` — the full `mongodb+srv://...` string. **Make sure it contains `/bharat-sanskriti`** before the `?` (so it reads your existing data, not an empty `test` DB).
   - `JWT_SECRET` — the long hex string from your `.env`.
   - Do **not** add `PORT` — Render sets it automatically.
4. Wait for the deploy. When live, copy the URL, e.g. `https://bharatsanskriti-api.onrender.com`.
5. Sanity check: open `<that-url>/api/festivals` in a browser — you should see a JSON array of festivals.

> 💤 Free Render services sleep after ~15 min idle; the first request after that takes ~30-60s to wake. Normal for free tier.

---

## Step 4 — Frontend on Vercel

1. Vercel → **Add New… → Project** → import this repo.
2. **Root Directory:** set to **`frontend`** (click *Edit* next to Root Directory and pick the `frontend` folder). `frontend/vercel.json` sets the framework to **Next.js**.
3. Expand **Environment Variables** and add:
   - **Name:** `VITE_API_BASE_URL`
   - **Value:** your Render backend URL from Step 3 (e.g. `https://bharatsanskriti-api.onrender.com`) — no trailing slash.
4. **Deploy**. When done, you get a URL like `https://bharat-sanskriti.vercel.app`.

Every page has its own address, so `/festivals/holi` and the rest work on refresh.

> If you ever change `VITE_API_BASE_URL`, you must **redeploy**: the value is read at build time, not runtime. The newer name, `NEXT_PUBLIC_API_BASE_URL`, works too.

---

## Step 5 — (Recommended) lock down CORS

The backend currently accepts requests from any origin. To restrict it to your live site, edit
[backend/server.js](backend/server.js) where it says `app.use(cors());`:

```js
app.use(cors({ origin: ["https://your-app.vercel.app", "http://localhost:3000"] }));
```

Commit + push → Render auto-redeploys. (Optional — the open version also works.)

---

## Verify it's live
1. Open the Vercel URL.
2. Festivals / Heritages / Traditions pages populate (data is coming from Render → Atlas).
3. Sign up / log in works.
4. The Chatur chatbot widget appears (Botpress, unchanged).
5. Browser console shows no CORS errors.

---

## Notes
- **Chatbot:** left as-is (Botpress webchat loaded by `frontend/src/components/Chatur.tsx`). Free at portfolio
  traffic (500 msgs + $5 AI credit/month). No backend involvement.
- **Local dev DNS fix:** `backend/server.js` points Node's DNS resolver at public DNS when the
  system resolver is misconfigured (a Windows quirk that broke `mongodb+srv`). No-op on Render/Linux.
- **Don't call the `/seed` routes in production** — they wipe and re-insert collections. Your data
  already lives in Atlas.
