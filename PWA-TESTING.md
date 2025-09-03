# Testing Your Progressive Web App (PWA) Locally

This guide will help you test your Learning Management System PWA locally to ensure all PWA features are working correctly.

## Prerequisites

1. A modern web browser (Chrome, Edge, or Firefox)
2. Your LMS application built for production

## Build for Production

Before testing, build your application for production:

```bash
npm run build
```

## Testing with a Local Server

You need to serve your production build with HTTPS to test all PWA features:

### Option 1: Using serve with HTTPS

1. Install serve globally if you haven't already:
   ```bash
   npm install -g serve
   ```

2. Generate a self-signed certificate:
   ```bash
   openssl req -newkey rsa:2048 -new -nodes -x509 -days 365 -keyout key.pem -out cert.pem
   ```

3. Serve your production build with HTTPS:
   ```bash
   serve -s dist --ssl-cert cert.pem --ssl-key key.pem
   ```

### Option 2: Using Vite Preview

Vite includes a preview command that can serve your production build:

```bash
npm run preview
```

## Testing PWA Features

### 1. Manifest and Installation

1. Open Chrome DevTools (F12 or Ctrl+Shift+I)
2. Go to the "Application" tab
3. In the sidebar, click on "Manifest"
4. Verify that your manifest is loaded correctly
5. Look for the "Add to Home Screen" option in your browser

### 2. Service Worker

1. In Chrome DevTools, go to the "Application" tab
2. In the sidebar, click on "Service Workers"
3. Verify that your service worker is registered and active
4. Check the console for any service worker related logs

### 3. Offline Functionality

1. After the service worker is activated, go to the "Network" tab in DevTools
2. Check the "Offline" checkbox to simulate offline mode
3. Refresh the page - your app should still work with cached resources
4. Navigate to different pages to test offline navigation

### 4. Lighthouse Audit

Run a Lighthouse audit to check your PWA score:

1. Open Chrome DevTools
2. Go to the "Lighthouse" tab
3. Check "Progressive Web App" category
4. Click "Generate report"
5. Review the results and fix any issues

## Common Issues and Solutions

### Service Worker Not Registering

- Make sure your service worker file is in the correct location
- Check browser console for errors
- Verify that the scope is correct

### Installation Prompt Not Showing

- The app must meet installability criteria
- User must interact with the site for at least 30 seconds
- The app must not have been installed before

### Offline Mode Not Working

- Check that your service worker is caching the correct files
- Verify that the cache strategy is appropriate for your needs
- Make sure you're using the correct cache names

## Testing on Mobile Devices

To test on mobile devices:

1. Use a tool like ngrok to expose your local server:
   ```bash
   ngrok http https://localhost:9879
   ```

2. Access the provided ngrok URL from your mobile device

3. Test installation and offline functionality on the device

## Additional Resources

- [MDN PWA Documentation](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps)
- [Google PWA Checklist](https://web.dev/pwa-checklist/)
- [Lighthouse PWA Audits](https://developers.google.com/web/tools/lighthouse/audits/pwa)



