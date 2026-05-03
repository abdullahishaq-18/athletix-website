# Athletix — FYP Landing Page

A static landing page for **Athletix**, an AI-powered fitness companion built as a Final Year Project at FAST NUCES.

## File structure

```
athletix/
├── index.html        ← Home page
├── about.html        ← About the FYP (problem, approach, tech stack)
├── contact.html      ← Contact form + team contact info
├── legal.html        ← Privacy, terms, disclaimer, credits
├── 404.html          ← Custom not-found page
├── styles.css        ← Shared stylesheet (all pages)
├── script.js         ← Shared JS (nav, reveal animations, parallax, contact form)
├── robots.txt
├── sitemap.xml
└── assets/
    ├── logo.png      ← Athletix logo (transparent)
    ├── app1.jpg      ← App screenshot 1
    ├── app2.jpg      ← App screenshot 2 (used in hero)
    ├── app3.jpg      ← App screenshot 3 (used in features)
    ├── dev1.jpg      ← (Optional) Photo for Khawaja Mohammad Abdullah Ishaq
    ├── dev2.jpg      ← (Optional) Photo for Azhan Shoaib
    └── dev3.jpg      ← (Optional) Photo for Subhan Tariq
```

## Adding developer photos

Drop a square image (~600×600px or larger) into the `assets/` folder named:

- `assets/dev1.jpg` — for Khawaja Mohammad Abdullah Ishaq
- `assets/dev2.jpg` — for Azhan Shoaib
- `assets/dev3.jpg` — for Subhan Tariq

The placeholder will automatically be replaced. JPG and PNG both work — if you use PNG, also update the `src` in `index.html`.

## Filling in placeholder values

Search `index.html` and `contact.html` for the following placeholders and replace them with real values:

- `azhan.shoaib@example.com` → real email
- `subhan.tariq@example.com` → real email
- `03XX-XXXXXXX` → real phone numbers
- `linkedin.com/in/azhanshoaib` → real LinkedIn URL
- `linkedin.com/in/subhantariq` → real LinkedIn URL

## Local preview

Just open `index.html` in a browser — no build step. For a proper local server (recommended for testing the contact form's mailto handler):

```bash
# Python 3
python3 -m http.server 8000

# Node.js
npx serve .
```

Then visit `http://localhost:8000`.

---

# Deploying to AWS (for one week)

You have two solid options. **Option A is the simplest and cheapest** — recommended for a one-week demo.

## Option A — S3 static website hosting (recommended)

This is the fastest, cheapest way. Estimated cost for one week of light traffic: **under $0.50**.

### 1. Create an S3 bucket

1. Go to the AWS S3 console → **Create bucket**
2. Bucket name: something unique like `athletix-fyp-site` (must be globally unique)
3. Region: `ap-south-1` (Mumbai) for Pakistan, or pick whatever's closest
4. **Uncheck** "Block all public access" (you'll see a confirmation checkbox — tick it)
5. Leave the rest as defaults → **Create bucket**

### 2. Enable static website hosting

1. Open the bucket → **Properties** tab → scroll to **Static website hosting** → **Edit**
2. Enable it
3. Index document: `index.html`
4. Error document: `404.html`
5. Save changes
6. Note the **Bucket website endpoint** at the bottom — that's your URL

### 3. Add a bucket policy for public read access

Go to **Permissions** tab → **Bucket policy** → **Edit**, paste this (replace `YOUR-BUCKET-NAME`):

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::YOUR-BUCKET-NAME/*"
    }
  ]
}
```

### 4. Upload the files

Either drag-and-drop the entire `athletix/` folder contents into the bucket via the console, or use the AWS CLI:

```bash
# Install AWS CLI first if you haven't: https://aws.amazon.com/cli/
aws configure   # one-time: enter your access key, secret, region

# From inside the athletix/ folder:
aws s3 sync . s3://YOUR-BUCKET-NAME/ --delete \
  --exclude "README.md" \
  --exclude ".git/*" \
  --cache-control "public, max-age=3600"
```

### 5. Visit your site

Open the bucket website endpoint (looks like `http://YOUR-BUCKET-NAME.s3-website.ap-south-1.amazonaws.com`).

### 6. Tear it down after a week

```bash
aws s3 rm s3://YOUR-BUCKET-NAME --recursive
aws s3api delete-bucket --bucket YOUR-BUCKET-NAME
```

---

## Option B — S3 + CloudFront (with HTTPS and faster global delivery)

If you want HTTPS or a custom domain, add CloudFront in front of S3.

### 1. Do steps 1–4 from Option A

But in step 1, leave "Block all public access" **enabled** (CloudFront will access the bucket privately).

Skip step 3 — no public bucket policy needed.

### 2. Create a CloudFront distribution

1. CloudFront console → **Create distribution**
2. Origin domain: select your S3 bucket from the dropdown
3. Origin access: **Origin access control settings (recommended)** → Create new OAC → Use the suggested defaults
4. Viewer protocol policy: **Redirect HTTP to HTTPS**
5. Default root object: `index.html`
6. Under **Custom error responses**: add a response for HTTP 403 and 404 → respond with `/404.html` and HTTP 404
7. Create distribution

After you create it, CloudFront will show a banner with a snippet of bucket policy to copy — paste it into your S3 bucket's Permissions → Bucket policy.

### 3. Wait ~5 minutes

CloudFront takes a few minutes to deploy globally. Once status shows **Enabled**, visit the **Distribution domain name** (e.g. `https://d1234abcd.cloudfront.net`).

### 4. (Optional) Custom domain

If you have a domain, add it as an alternate domain name in CloudFront and create an ACM certificate in `us-east-1` for HTTPS. Then point your DNS A/AAAA records (Alias if Route 53) at the CloudFront distribution.

---

## Quick checklist before deploying

- [ ] Replace placeholder emails, phone numbers, LinkedIn URLs in `index.html` and `contact.html`
- [ ] Drop real developer photos into `assets/dev1.jpg`, `dev2.jpg`, `dev3.jpg` (or remove the `<img>` tags to keep the placeholders)
- [ ] Verify the APK download link in `index.html` still works
- [ ] Open all four pages locally and click every link
- [ ] Test on a phone (the layout is fully responsive)

## Cost estimate for one week (S3 only)

- Storage: ~1 MB → essentially free
- Requests: even 10,000 page views ≈ $0.01
- Data transfer: 100 MB ≈ $0.01

**Total expected cost for the week: well under $1.** S3 free tier covers the first 5 GB of storage and 20,000 GET requests per month — you'll likely pay nothing.

---

## Tech notes

- **No build step** — everything is plain HTML/CSS/JS
- **No external dependencies** beyond Google Fonts (Fraunces + Inter)
- **Responsive** — tested down to 360px width
- **Accessible** — semantic HTML, alt text on images, keyboard-navigable
- **SEO-ready** — meta descriptions, Open Graph tags, sitemap, robots.txt

## Credits

Built by the Athletix team:
- Khawaja Mohammad Abdullah Ishaq — ML Engineer
- Azhan Shoaib — Mobile Developer
- Subhan Tariq — Backend & RAG

Supervised by Dr. Muhammad Amin, FAST NUCES.

## License

© 2026 Athletix Team. All rights reserved.
