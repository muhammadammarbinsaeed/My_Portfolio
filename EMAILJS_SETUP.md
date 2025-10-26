# EmailJS Setup Guide

Follow these steps to enable automatic email sending from your contact form:

## Step 1: Create EmailJS Account

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Click "Sign Up" and create a free account
3. Verify your email address

## Step 2: Add Email Service

1. After logging in, go to **Email Services**
2. Click **Add New Service**
3. Choose **Gmail** (or your preferred email provider)
4. Click **Connect Account** and authorize EmailJS to send emails
5. Copy the **Service ID** (looks like: `service_xxxxxxx`)

## Step 3: Create Email Template

1. Go to **Email Templates**
2. Click **Create New Template**
3. Set up your template with these variables:

**Template Content:**
```
Subject: New Portfolio Contact - {{subject}}

You have a new message from your portfolio website!

From: {{from_name}}
Email: {{from_email}}
Subject: {{subject}}

Message:
{{message}}

---
Sent from Portfolio Contact Form
```

4. Save the template and copy the **Template ID** (looks like: `template_xxxxxxx`)

## Step 4: Get Public Key

1. Go to **Account** → **General**
2. Find your **Public Key** (looks like: `xxxxxxxxxxxxxxx`)

## Step 5: Update Your Code

Open `src/components/Contact.jsx` and replace these lines (around line 24-26):

```javascript
const serviceId = 'YOUR_SERVICE_ID'  // Replace with your Service ID
const templateId = 'YOUR_TEMPLATE_ID'  // Replace with your Template ID
const publicKey = 'YOUR_PUBLIC_KEY'  // Replace with your Public Key
```

With your actual values:

```javascript
const serviceId = 'service_xxxxxxx'  // Your actual Service ID
const templateId = 'template_xxxxxxx'  // Your actual Template ID
const publicKey = 'xxxxxxxxxxxxxxx'  // Your actual Public Key
```

## Step 6: Install Dependencies

Run this command in your terminal:

```bash
npm install
```

## Step 7: Test It!

1. Start your development server: `npm run dev`
2. Fill out the contact form and submit
3. You should receive an email at muhammadammar1039@gmail.com
4. WhatsApp will also open with the message

## Free Tier Limits

EmailJS free tier includes:
- 200 emails per month
- 2 email templates
- 1 email service

This is perfect for a portfolio website!

## Troubleshooting

**If emails aren't sending:**
1. Check browser console for errors
2. Verify all IDs are correct in Contact.jsx
3. Make sure you authorized Gmail in EmailJS
4. Check EmailJS dashboard for error logs

**Alternative: Use FormSubmit (No Setup Required)**

If you want an even simpler solution without EmailJS setup, I can update the code to use FormSubmit.co instead - it requires zero configuration!
