# Google AdSense Integration Guide for DevToolBox

DevToolBox is architected to remain strictly compliant with Google AdSense Program Policies before and after approval.

## Built-In Safeguards

- **No Fake Ads:** When AdSense is disabled or unconfigured, `<AdSlot />` renders nothing in production.
- **No Accidental Clicks:** Tool pages place `<AdSlot />` well below the interactive workbench and action buttons.
- **Clear Labeling:** Active ad containers render a visible `"Advertisement"` label above the ad unit.
- **Consent-Gated Loading:** AdSense scripts and `<ins class="adsbygoogle">` requests load only after the visitor grants advertising consent in the Consent Manager.

## Step 1: Pre-Approval Checklist

Before applying to Google AdSense:

1. Deploy DevToolBox to your custom domain over HTTPS (`NEXT_PUBLIC_SITE_URL="https://yourdomain.com"`).
2. Verify all 17+ routes work cleanly, including `/about`, `/contact`, `/privacy-policy`, `/cookie-policy`, `/terms`, and `/disclaimer`.
3. Update `NEXT_PUBLIC_CONTACT_EMAIL` to a working email address on your domain.
4. Ensure `NEXT_PUBLIC_ADSENSE_ENABLED` remains `"false"` during initial review if you do not yet have an approved publisher account, or follow Google's site-verification instructions.

## Step 2: Configure Publisher & Ad Unit IDs (After Approval)

1. Sign in to Google AdSense and create responsive Display / In-article ad units as desired:
   - Header / Top Banner (`NEXT_PUBLIC_ADSENSE_SLOT_HEADER`)
   - Desktop Sidebar (`NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR`)
   - In-Content Article Unit (`NEXT_PUBLIC_ADSENSE_SLOT_IN_CONTENT`)
   - End-of-Content Unit (`NEXT_PUBLIC_ADSENSE_SLOT_FOOTER`)
2. Set the following environment variables in Vercel (or `.env.local`):

   ```env
   NEXT_PUBLIC_ADSENSE_ENABLED="true"
   NEXT_PUBLIC_ADSENSE_AUTO_ADS="false"
   NEXT_PUBLIC_ADSENSE_PUBLISHER_ID="ca-pub-XXXXXXXXXXXXXXXX"
   NEXT_PUBLIC_ADSENSE_SLOT_HEADER="1234567890"
   NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR="2345678901"
   NEXT_PUBLIC_ADSENSE_SLOT_IN_CONTENT="3456789012"
   NEXT_PUBLIC_ADSENSE_SLOT_FOOTER="4567890123"
   ```

3. Add your `ads.txt` file at `public/ads.txt` with the exact line provided by Google AdSense:

   ```text
   google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0
   ```

4. Redeploy your application and test in a browser after accepting Advertising cookies in the Cookie Settings modal.

## Step 3: Local Layout Inspection (Development Only)

If you want to verify where `<AdSlot />` containers sit on desktop and mobile during local development without loading live ads:

```env
NEXT_PUBLIC_SHOW_AD_SLOTS_DEV="true"
```

This shows dashed non-clickable layout boxes only when `NODE_ENV === "development"`.
