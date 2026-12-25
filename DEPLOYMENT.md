# Deploying Lahug Christian School to Hostinger via GitHub Actions

This repository builds as a pure static site (`dist/`) and automatically deploys to **`https://lahugchristianschool.octanity.net/`** on Hostinger every time you push to the `main` branch.

## 1. Locate Your Hostinger FTP Credentials

1. Sign in to **Hostinger hPanel** and open **Websites → Manage** for `octanity.net` (or the `lahugchristianschool.octanity.net` website entry).
2. Open **Files → FTP Accounts** from the left sidebar.
3. Note these values:
   - **FTP Hostname / IP** (for example: `ftp.octanity.net` or your numeric server IP)
   - **FTP Username** (for example: `u123456789.lahug`)
   - **FTP Password** (create or reset it in hPanel if needed)
   - **Directory** mapped to `lahugchristianschool.octanity.net` (for example: `/public_html/`, `/public_html/lahugchristianschool/`, or `/` if the FTP user is scoped directly to the subdomain folder).

> **Tip:** Hostinger lets you create a dedicated FTP account scoped directly to the `lahugchristianschool.octanity.net` subdomain folder. Doing so is safer because the GitHub Action can only touch files for that website.

## 2. Add GitHub Repository Secrets

In your GitHub repository:

1. Go to **Settings → Secrets and variables → Actions**.
2. Click **New repository secret** and create:

| Secret Name | Example Value | Required |
| :--- | :--- | :--- |
| `FTP_SERVER` | `ftp.octanity.net` or server IP | Yes |
| `FTP_USERNAME` | `u123456789.lahug` | Yes |
| `FTP_PASSWORD` | Your FTP password | Yes |
| `FTP_SERVER_DIR` | `/public_html/` (include trailing slash) | Optional (defaults to `/public_html/`) |

## 3. Trigger Your First Deployment

- Push any change to the `main` branch, **or**
- Go to **Actions → Deploy Lahug Christian School to Hostinger → Run workflow**.

GitHub Actions will:
1. Run `npm ci` (or `npm install` when no lock file is present) and `npm run build` to produce `./dist/` (including `public/.htaccess`, `logo.png`, `qrcode.png`, and generated images).
2. Upload changed files to Hostinger over FTPS (port `21`) via `SamKirkland/FTP-Deploy-Action@v4.3.5`.

### Troubleshooting FTPS vs FTP
- The workflow defaults to `protocol: ftps` (TLS encrypted).
- If Hostinger rejects the TLS handshake or times out on your specific hosting plan, open `.github/workflows/deploy.yml` and change `protocol: ftps` to `protocol: ftp`.
- Double-check that `FTP_SERVER_DIR` ends with a trailing `/` (for example `/public_html/` or `/`).

## 4. Updating School Content

All editable copy—school phone number, official email, announcements, faculty roster, academic schedules, and gallery captions—lives in **one file**:

```text
src/data/schoolContent.ts
```

Replace items marked `[Editable]` with your latest official records, commit, and push to `main`. GitHub Actions will rebuild and publish the updated site automatically.

## 5. Connecting Live Inquiry Form Submissions (Optional)

Because Hostinger static hosting does not run a custom Node.js backend, the parent inquiry form validates all fields and prepares a clean confirmation receipt with direct `mailto:` and copy actions out of the box.

To send form submissions directly to your admissions email inbox without opening a mail app:
1. Create a free form endpoint (e.g., Formspree or a simple Hostinger PHP mail handler).
2. Paste the endpoint URL into `SCHOOL_PROFILE.inquiryFormEndpoint` in `src/data/schoolContent.ts`.
3. Commit and push to `main`.
