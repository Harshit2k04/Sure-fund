# SureFund — Loan Application & Lead Management Platform

SureFund is a web application for a loan agency (DSA) in Lucknow. Customers can apply for loans online, and the admin team can manage all the leads in one place.

**Live website:** [https://www.surefund.in](https://www.surefund.in)  
**Source code:** [github.com/Harshit2k04/Sure-fund](https://github.com/Harshit2k04/Sure-fund)

---

## What problem does it solve?

Loan agents usually handle customers through calls, WhatsApp and paper files. Leads get lost and customers keep asking "what is my status?".

SureFund puts everything in one system:
- Customers apply online and track their status.
- The admin sees every lead, updates its status and keeps notes.

---

## What I built (Features)

**For customers**
- Pages for Personal Loan, Business Loan, Credit Card and Loan Against Property
- EMI calculator
- 5-step application form (personal details, employment, loan details, document upload, review)
- Upload PAN and Aadhaar documents
- Login with email OTP (no password needed)
- Customer portal to see application status and notifications

**For admin**
- Secure admin login
- Dashboard with lead counts
- Search and filter leads
- Update lead status (New, Contacted, Under Review, Approved, Rejected, Disbursed)
- Add notes and follow-up reminders
- View uploaded documents
- Export leads to Excel

**Other**
- Automatic eligibility check (Qualified / Needs Review) based on income, CIBIL score and experience
- Email alerts to the admin for every new lead, and a confirmation email to the customer
- Customer gets a notification when the admin changes the status

---

## Tech Stack

| Part | Technology |
|---|---|
| Frontend | Next.js 15, React, TypeScript, Tailwind CSS |
| Backend | Next.js API routes |
| Database | MongoDB with Mongoose |
| Validation | Zod |
| Authentication | JWT stored in httpOnly cookies, bcrypt for admin password |
| File storage | Cloudinary |
| Email | Nodemailer (Gmail) |

---

## How it works

1. The customer fills the 5-step form on the website.
2. The server validates the data, runs the eligibility check and saves a **Lead** in MongoDB.
3. A **Loan Application** is created and linked to that lead.
4. The admin gets an email and sees the lead in the dashboard.
5. The admin changes the status, and the customer sees it in their portal.

```
Browser  →  Next.js (pages + API routes)  →  MongoDB
                         ├→ Cloudinary (documents)
                         └→ Gmail / Nodemailer (emails)
```

---

## Database

| Collection | Purpose |
|---|---|
| Admin | Admin account |
| Customer | Portal user and OTP |
| Lead | Customer's form data, status, notes |
| LoanApplication | Formal application, linked to Lead and Customer |
| Notification | Messages shown to the customer |
| CibilRequest | Free CIBIL check requests |

---

## Run it locally

```bash
git clone https://github.com/Harshit2k04/Sure-fund.git
cd Sure-fund
npm install
cp .env.example .env.local     # fill in your own values
npx tsx scripts/seedAdmin.ts   # creates the admin account
npm run dev
```

Open `http://localhost:3000`

Main pages:
- Website: `/`
- Customer portal: `/portal/login`
- Admin dashboard: `/admin/login`

**Environment variables needed:** `MONGODB_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_DEFAULT_PASSWORD`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `GMAIL_USER`, `GMAIL_APP_PASSWORD`, `NOTIFY_EMAIL_TO`

---

## Limitations and future improvements

- CIBIL score is not fetched live yet. The form only saves the request for manual follow-up.
- OTP is stored as plain text; hashing it and limiting wrong attempts would make it safer.
- Only one admin account.
- No automated tests yet.

---

## License

MIT

## Author

Harshit — [GitHub](https://github.com/Harshit2k04)