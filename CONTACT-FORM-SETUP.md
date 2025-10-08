# 📧 Contact Form Setup Guide

## Your Email Configuration

**Email Address:** mohamed2rhzaoui@gmail.com

The contact form is now configured to send all submissions to this email address using **Formspree**.

---

## ✅ What's Already Done

1. ✅ Form configured with Formspree endpoint
2. ✅ Email address updated in `data/config.json`
3. ✅ Form validation working (client-side)
4. ✅ Success/error messages implemented
5. ✅ AJAX submission (no page reload)

---

## 🚀 How to Activate (2 Simple Steps)

### Step 1: Create Free Formspree Account

1. Go to: **https://formspree.io/register**
2. Sign up with **mohamed2rhzaoui@gmail.com**
3. Verify your email

### Step 2: Create a Form

1. After logging in, click **"+ New Form"**
2. Give it a name: `Guelmim Investor Day Contact`
3. Formspree will give you a form ID like: `xabcd123`
4. Copy this ID

### Step 3: Update Your Website

Open `contact.html` and find this line (around line 58):

```html
<form class="form contact-form" id="contactForm" action="https://formspree.io/f/xgvewpnn" method="POST" novalidate>
```

Replace `xgvewpnn` with your actual form ID:

```html
<form class="form contact-form" id="contactForm" action="https://formspree.io/f/YOUR_FORM_ID" method="POST" novalidate>
```

---

## 🎯 How It Works

1. **User fills out form** on your website
2. **Form submits** to Formspree servers
3. **Formspree forwards** email to mohamed2rhzaoui@gmail.com
4. **You receive email** with all form details:
   - Name
   - Email
   - Subject
   - Message

---

## 📊 Formspree Free Plan Features

✅ **50 submissions/month** (free)
✅ **Email notifications** to your Gmail
✅ **Spam filtering** built-in
✅ **No backend needed**
✅ **AJAX support** (no page reload)
✅ **Export submissions** (CSV)

If you need more than 50 submissions/month, upgrade to paid plan ($10/month for 1000 submissions).

---

## 🔧 Alternative: EmailJS (If You Prefer)

If you don't want to use Formspree, you can use EmailJS instead:

### EmailJS Setup:

1. Go to: **https://www.emailjs.com/**
2. Create free account
3. Add Gmail email service
4. Create email template
5. Get your Service ID, Template ID, and User ID

Then update the contact form script in `contact.html` to use EmailJS SDK.

---

## 🧪 Testing the Form

### Before Formspree Setup:
The form will validate but won't send emails yet.

### After Formspree Setup:
1. Go to: http://127.0.0.1:8000/contact.html
2. Fill out the form:
   - Name: Test User
   - Email: test@example.com
   - Subject: Test Message
   - Message: This is a test
3. Click "Envoyer"
4. You should see success message
5. Check **mohamed2rhzaoui@gmail.com** inbox
6. You should receive an email from Formspree

---

## 📧 Email Format You'll Receive

```
From: Formspree <noreply@formspree.io>
To: mohamed2rhzaoui@gmail.com
Subject: New submission from Guelmim Investor Day Contact

Name: [User's Name]
Email: [User's Email]
Subject: [Subject Line]
Message: [User's Message]

---
Reply to this email to contact the sender directly.
```

---

## 🔒 Security Features

✅ **Client-side validation** - Prevents invalid submissions
✅ **Email validation** - Checks proper email format
✅ **Required fields** - Name, email, subject, message must be filled
✅ **Spam protection** - Formspree has built-in spam filtering
✅ **HTTPS only** - Secure transmission

---

## 📱 Form Features

✅ **Responsive design** - Works on mobile, tablet, desktop
✅ **Accessibility** - Screen reader friendly
✅ **Error messages** - Shows exactly what's wrong
✅ **Success message** - Confirms submission
✅ **No page reload** - Smooth AJAX submission
✅ **Auto-focus** - Guides user to errors

---

## 🐛 Troubleshooting

### Form submits but no email received:
1. Check spam/junk folder
2. Verify Formspree email is verified
3. Check Formspree dashboard for submissions

### Form shows error:
1. Check browser console (F12)
2. Verify internet connection
3. Check Formspree form ID is correct

### Formspree limit reached (50/month):
1. Upgrade to paid plan
2. Or wait for next month reset
3. Or switch to EmailJS (free 200/month)

---

## 💡 Pro Tips

1. **Test first** before going live
2. **Add to spam whitelist**: Add formspree.io to Gmail whitelist
3. **Create Gmail filter**: Auto-label emails from Formspree
4. **Check submissions**: Log into Formspree dashboard to see all submissions
5. **Download data**: Export submissions as CSV from Formspree

---

## 🎨 Customization

### Change success message:
Edit line in `contact.html`:
```html
<div class="form-success" id="contactSuccess" style="display: none;" tabindex="-1" role="alert">
  <p>✓ Your custom message here</p>
</div>
```

### Change button text:
Edit line in `contact.html`:
```html
<button type="submit" class="btn btn--primary btn--full">Your Text Here</button>
```

---

## 📊 Current Configuration

| Setting | Value |
|---------|-------|
| Recipient Email | mohamed2rhzaoui@gmail.com |
| Form Service | Formspree |
| Form ID | xgvewpnn (UPDATE THIS!) |
| Method | POST (AJAX) |
| Validation | Client-side + Server-side |
| Rate Limit | 50/month (free plan) |

---

## ✅ Quick Checklist

- [ ] Sign up for Formspree account
- [ ] Verify email address
- [ ] Create new form in Formspree
- [ ] Copy form ID
- [ ] Update form ID in contact.html
- [ ] Test the form
- [ ] Check email inbox
- [ ] Add formspree.io to Gmail whitelist
- [ ] Create Gmail filter (optional)

---

## 📞 Need Help?

If you have issues:
1. Check Formspree documentation: https://help.formspree.io/
2. Check browser console for errors (F12)
3. Verify form ID is correct
4. Test with a simple submission

---

**Status:** ✅ Form configured and ready to use after Formspree setup!

**Next Step:** Sign up at https://formspree.io/register with mohamed2rhzaoui@gmail.com
