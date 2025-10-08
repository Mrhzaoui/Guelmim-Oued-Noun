# 📧 Contact Form - Complete Setup

## ✅ What's Configured

Your contact form at http://127.0.0.1:8000/contact.html is now configured to send emails to:

**📬 mohamed2rhzaoui@gmail.com**

---

## 🎯 How It Works

```
User fills form → Formspree processes → Email sent to your Gmail
```

**What you'll receive in email:**
- **From:** User's name and email (you can reply directly)
- **Subject:** Subject line + sender name
- **Body:** Full message content

---

## 🚀 SETUP STEPS (5 Minutes)

### Step 1: Create Formspree Account (2 min)

1. Go to: **https://formspree.io/register**
2. Enter email: `mohamed2rhzaoui@gmail.com`
3. Choose password
4. Click "Sign Up"
5. **Check your Gmail** and verify email

### Step 2: Create Your Form (1 min)

1. After login, click **"+ New Form"**
2. Form name: `Guelmim Investor Day Contact`
3. Click "Create"
4. You'll see your form ID like: `xabcd123`
5. **Copy this ID!**

### Step 3: Update Your Website (2 min)

1. Open file: `contact.html`
2. Go to line 58
3. Find this:
   ```html
   action="https://formspree.io/f/xgvewpnn"
   ```
4. Replace `xgvewpnn` with your actual form ID:
   ```html
   action="https://formspree.io/f/xabcd123"
   ```
5. Save the file

---

## 🧪 Test Your Form

1. Open: http://127.0.0.1:8000/contact.html
2. Fill out form:
   - **Name:** Test User
   - **Email:** yourtest@example.com
   - **Subject:** Test Message
   - **Message:** This is a test submission
3. Click **"Envoyer le message"**
4. You should see: ✓ Success message
5. **Check Gmail inbox** (mohamed2rhzaoui@gmail.com)
6. You should receive email within 1 minute

---

## 📨 Email Format You'll Receive

```
From: Test User <yourtest@example.com>
To: mohamed2rhzaoui@gmail.com
Subject: Test Message - de Test User

This is a test submission

---
Name: Test User
Email: yourtest@example.com
Subject: Test Message

Sent via Guelmim Investor Day website
```

**Reply button will reply directly to the sender!**

---

## ✨ Features Included

✅ **Form validation** - Prevents empty/invalid submissions
✅ **Email validation** - Checks proper format
✅ **Real-time errors** - Shows what's wrong immediately
✅ **Success message** - Confirms submission
✅ **AJAX submission** - No page reload
✅ **Reply-to configured** - You can reply directly
✅ **Subject line** - Includes sender name
✅ **Spam protection** - Formspree filters spam
✅ **Mobile responsive** - Works on all devices
✅ **Accessible** - Screen reader friendly

---

## 💰 Pricing

### Formspree FREE Plan:
- ✅ **50 submissions/month**
- ✅ **Email notifications**
- ✅ **Spam filtering**
- ✅ **AJAX support**
- ✅ **Reply-to headers**

**If you need more:**
- **$10/month** = 1,000 submissions
- **$20/month** = 5,000 submissions

Most small businesses never exceed 50/month!

---

## 🔒 Security

✅ **HTTPS only** - Encrypted transmission
✅ **No database** - No data stored on your server
✅ **Spam protection** - Built-in honeypot & reCAPTCHA
✅ **Email validation** - Rejects invalid emails
✅ **Rate limiting** - Prevents abuse

---

## 🐛 Troubleshooting

### Problem: Form submits but no email
**Solution:**
1. Check spam folder in Gmail
2. Verify email at Formspree.io
3. Check Formspree dashboard for submissions
4. Wait 5 minutes (sometimes delayed)

### Problem: Error message appears
**Solution:**
1. Check form ID is correct in contact.html
2. Check internet connection
3. View browser console (F12) for errors
4. Verify all form fields are filled

### Problem: Monthly limit reached
**Solution:**
1. Upgrade Formspree plan
2. Or switch to EmailJS (200 free/month)
3. Or wait for next month reset

---

## 📊 Current Configuration

| Setting | Value |
|---------|-------|
| **Recipient** | mohamed2rhzaoui@gmail.com |
| **Service** | Formspree |
| **Form ID** | xgvewpnn (UPDATE THIS!) |
| **Method** | POST (AJAX) |
| **Validation** | Client + Server |
| **Limit** | 50/month (free) |
| **Reply-To** | User's email |
| **Subject** | Custom format |

---

## 💡 Tips

### Gmail Setup:
1. **Whitelist Formspree:**
   - Add noreply@formspree.io to contacts
   - Prevents spam filtering

2. **Create Filter (Optional):**
   - Gmail → Settings → Filters
   - Create filter for: `from:formspree.io`
   - Label: "Investor Day Contacts"
   - Auto-categorize submissions

3. **Enable Notifications:**
   - Gmail mobile app notifications
   - Never miss a submission

### Formspree Dashboard:
- View all submissions online
- Export as CSV
- See submission stats
- Configure spam settings

---

## 🎨 Customization (Optional)

### Change Success Message:
Edit in `contact.html`:
```html
<p>✓ Your custom success message here!</p>
```

### Change Button Text:
Edit in `contact.html`:
```html
<button type="submit">Your Custom Button Text</button>
```

### Add More Fields:
Add to form in `contact.html`:
```html
<div class="form-group">
  <label for="phone">Phone</label>
  <input type="tel" id="phone" name="phone">
</div>
```

---

## 📱 Mobile Testing

1. Open on phone: http://YOUR_IP:8000/contact.html
2. Test form submission
3. Verify responsive design
4. Check success message appears

---

## 🚀 Going Live

When deploying to production:

1. **Deploy website** (Netlify/Vercel/etc)
2. **Form keeps working** - No changes needed!
3. **Update email if needed** - Change in config.json
4. **Monitor submissions** - Check Formspree dashboard

---

## ✅ Checklist

- [ ] Sign up at formspree.io
- [ ] Verify email address
- [ ] Create new form
- [ ] Copy form ID
- [ ] Update contact.html with form ID
- [ ] Save file
- [ ] Test form submission
- [ ] Check Gmail inbox
- [ ] Add formspree to contacts
- [ ] Create Gmail filter (optional)
- [ ] Test on mobile
- [ ] Ready to go live! 🎉

---

## 📞 Support

**Formspree Help:**
- Documentation: https://help.formspree.io/
- Email: help@formspree.io

**Your Setup:**
- All files configured ✅
- Just need to create Formspree account
- Then update form ID
- That's it!

---

## 🎉 You're Done!

After completing the 3 steps above:
- Form will send emails to mohamed2rhzaoui@gmail.com
- You can reply directly to users
- No coding required
- Works immediately

**Good luck with your Investor Day event! 🚀**
