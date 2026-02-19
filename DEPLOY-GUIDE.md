# 🚀 Small Print — How to Get This Live

## What You're Deploying
A web app (Small Print) with a secure backend that hides your API key.
Total time: ~15 minutes. No coding required — just copy/paste and click.

---

## Step 1: Get Your Accounts (5 min, one-time)

### A) Anthropic API Key
1. Go to https://console.anthropic.com
2. Sign up or log in
3. Click **API Keys** → **Create Key**
4. Copy it (starts with `sk-ant-...`) — save it somewhere safe
5. Add credit ($10-20 is plenty for testing — each document review costs ~$0.02)

### B) Vercel Account (free)
1. Go to https://vercel.com
2. Click **Sign Up** → sign up with your email (or GitHub if you have one)
3. That's it — free tier is more than enough

### C) GitHub Account (free)
1. Go to https://github.com
2. Sign up if you don't have one
3. This is where your code lives

---

## Step 2: Upload the Code to GitHub (3 min)

1. Log into GitHub
2. Click the **+** in the top right → **New repository**
3. Name it `smallprint`
4. Make sure **Private** is selected (keeps your code private)
5. Click **Create repository**
6. On the next page, click **"uploading an existing file"**
7. Drag ALL the files from the `smallprint-deploy` folder I gave you into the upload box
8. Click **Commit changes**

---

## Step 3: Deploy on Vercel (3 min)

1. Go to https://vercel.com/dashboard
2. Click **Add New...** → **Project**
3. It'll ask you to connect GitHub — do that
4. Find and select your `smallprint` repo
5. Vercel will auto-detect it's a Next.js project
6. **Before clicking Deploy**, click **Environment Variables**
7. Add this variable:
   - Name: `ANTHROPIC_API_KEY`
   - Value: paste your `sk-ant-...` key
8. Click **Deploy**
9. Wait ~60 seconds
10. You'll get a URL like `smallprint-xyz.vercel.app` — that's your live app!

---

## Step 4: Test It

1. Open your Vercel URL
2. Try uploading a document
3. Check that analysis works
4. Test the student mode, calendar buttons, etc.

---

## Sharing With Beta Testers

Just send them the Vercel URL. No install needed — it works in any browser.

If you want a custom domain (like smallprint.app):
1. Buy the domain from Namecheap, GoDaddy, etc.
2. In Vercel → Settings → Domains → Add your domain
3. Update your DNS as Vercel tells you (they give exact instructions)

---

## Costs

| Item | Cost |
|------|------|
| Vercel hosting | Free (hobby tier) |
| GitHub | Free |
| Anthropic API | ~$0.02 per document review |
| Custom domain | ~$10-15/year (optional) |

**So for 1,000 beta test reviews, you'd spend about $20 on API costs.**

---

## If Something Goes Wrong

- **"Build failed"** on Vercel → Check that all files were uploaded to GitHub
- **Analysis not working** → Check your API key is correct in Vercel Environment Variables
- **Want to update the app** → Upload new files to GitHub, Vercel auto-redeploys

---

## Security

✅ Your API key is stored securely in Vercel's environment variables
✅ It NEVER reaches the user's browser
✅ All API calls go through your backend (/api/analyze)
✅ Documents are processed and discarded — nothing stored
✅ The app runs over HTTPS automatically
