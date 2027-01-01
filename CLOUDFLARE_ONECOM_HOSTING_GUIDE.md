# Host dansk4pas.dk with one.com and Cloudflare

This guide uses:

- one.com only for domain registration and renewal
- Cloudflare Free for DNS, SSL, Pages hosting, Workers, and Email Routing
- Cloudflare Pages for the React/Vite app
- Cloudflare Worker for `/api/support`
- Make Free for the private support webhook
- Gmail `jahadclass@gmail.com` as the personal support inbox
- Optional Firebase for login and progress synchronization

Do not buy:

- one.com Web Hosting
- one.com mailbox
- Office 365
- a paid Cloudflare plan

The one.com error:

```text
The upper limit for addresses available has been reached
```

means one.com cannot create another one.com mailbox under your current package. It does not block Cloudflare Email Routing.

Cloudflare Email Routing is an incoming email forwarding rule. It is not a one.com mailbox account.

---

# Part 1: Prepare your accounts

## Step 1: Create a Cloudflare account

1. Go to Cloudflare.
2. Click **Sign Up**.
3. Create an account with your email and password.
4. Verify your email.
5. Choose the **Free** plan.
6. Do not buy a paid Cloudflare plan.

Checkpoint:

- You can log in to Cloudflare.
- Your account plan shows **Free**.

---

## Step 2: Create a Make account

1. Go to Make.
2. Create a free account.
3. Verify your email.
4. Log in.

Do not buy a paid Make plan yet.

Checkpoint:

- You can log in to Make.
- You can create a scenario.

---

# Part 2: Move dansk4pas.dk DNS to Cloudflare

## Step 3: Add dansk4pas.dk to Cloudflare

1. In Cloudflare, click **Add a Site**.
2. Enter:

```text
dansk4pas.dk
```

3. Choose the **Free** plan.
4. Continue through the DNS scan.
5. Cloudflare will show two nameservers.

Write down the exact two nameservers Cloudflare gives you.

Example format only:

```text
ava.ns.cloudflare.com
bob.ns.cloudflare.com
```

Do not use the example nameservers unless Cloudflare gives you those exact names.

Checkpoint:

- Cloudflare has shown your two exact nameservers.
- You have copied both nameservers somewhere safe.

---

## Step 4: Change nameservers at one.com

1. Log in to one.com.
2. Open **Domains**.
3. Select `dansk4pas.dk`.
4. Open **DNS settings**, **Nameservers**, or **Advanced DNS**.
5. Choose **Use custom nameservers**.
6. Replace the existing nameservers with the two Cloudflare nameservers.
7. Save.

Do not:

- transfer the domain
- delete the domain
- buy Web Hosting
- buy a mailbox
- create a one.com email account

Checkpoint:

- The one.com nameserver settings show the two Cloudflare nameservers.
- The domain registration still belongs to one.com.

Nameserver changes can take from a few minutes to 24 hours.

---

## Step 5: Wait for Cloudflare to activate the domain

1. In Cloudflare, open the `dansk4pas.dk` zone.
2. Check the domain status.
3. Wait until Cloudflare shows:

```text
Active
```

Do not continue to Email Routing until this status is Active.

Checkpoint:

- Cloudflare shows `dansk4pas.dk` as **Active**.
- The two nameservers at one.com match the Cloudflare nameservers.

---

# Part 3: Host the app with Cloudflare Pages

## Step 6: Create a Pages project

1. In Cloudflare, open **Workers & Pages**.
2. Click **Create**.
3. Choose **Pages**.
4. Choose **Connect to Git**.
5. Connect your GitHub account.
6. Select:

```text
SaeidAshian/danishforcitizenship
```

7. Choose production branch:

```text
main
```

8. Configure:

```text
Framework preset: Vite
Build command: npm run build
Build output directory: dist
Root directory: /
```

9. Add environment variable:

```text
NODE_VERSION = 20
```

10. Add environment variable:

```text
VITE_SUPPORT_ENDPOINT = /api/support
```

11. Deploy.

Checkpoint:

- The Pages build finishes successfully.
- Cloudflare gives you a Pages URL such as `something.pages.dev`.
- Opening the Pages URL shows the app.

If the build fails, stop and copy the build error before continuing.

---

## Step 7: Add dansk4pas.dk to Pages

1. Open your Pages project.
2. Go to **Custom domains**.
3. Click **Set up a custom domain**.
4. Add:

```text
dansk4pas.dk
```

5. Add:

```text
www.dansk4pas.dk
```

Cloudflare should create the required DNS records because the domain is already managed by Cloudflare.

Checkpoint:

- `dansk4pas.dk` is listed as a Pages custom domain.
- `www.dansk4pas.dk` is listed as a Pages custom domain.
- SSL certificate status is Active or Pending/Provisioning.

SSL provisioning can take a few minutes.

---

## Step 8: Test the domain

Open:

```text
https://dansk4pas.dk
```

Check:

- The app loads.
- There is no certificate warning.
- The address bar shows HTTPS.

Also test:

```text
https://www.dansk4pas.dk
```

At this point it may show the app or redirect. The redirect will be configured next.

Checkpoint:

- `https://dansk4pas.dk` loads the app.
- HTTPS certificate is valid.

---

## Step 9: Redirect www to the main domain

1. In Cloudflare, open the `dansk4pas.dk` zone.
2. Open **Rules**.
3. Open **Redirect Rules**.
4. Click **Create rule**.
5. Choose **Static redirect** if available.
6. Match:

```text
Host equals www.dansk4pas.dk
```

7. Destination:

```text
https://dansk4pas.dk${http.request.uri.path}
```

8. Status code:

```text
301 Permanent Redirect
```

9. Preserve query parameters.
10. Save and deploy.

Cloudflare’s current dashboard wording may differ. Use the static redirect rule and a host match for `www.dansk4pas.dk`.

Checkpoint:

- Opening `https://www.dansk4pas.dk/test` redirects to `https://dansk4pas.dk/test`.
- The redirect status is 301.

---

# Part 4: Create the support Worker

## Step 10: Create a Worker

1. In Cloudflare, open **Workers & Pages**.
2. Click **Create**.
3. Choose **Worker**.
4. Name it:

```text
dansk4pas-support
```

5. Open the Worker editor.
6. Replace the default code with the contents of:

```text
workers/support-worker.js
```

7. Save.
8. Deploy.

Checkpoint:

- Worker deploys successfully.
- Worker name is `dansk4pas-support`.

Do not edit the Worker code unless a build or test error requires it.

---

## Step 11: Create the KV rate-limit namespace

1. In Cloudflare, open **Workers & Pages**.
2. Open **KV**.
3. Create namespace:

```text
dansk4pas-support-rate-limit
```

4. Open the `dansk4pas-support` Worker.
5. Go to **Settings → Bindings**.
6. Add a **KV namespace binding**.
7. Variable name:

```text
RATE_LIMIT
```

8. Select:

```text
dansk4pas-support-rate-limit
```

9. Save.

Checkpoint:

- Worker binding variable is exactly `RATE_LIMIT`.
- Binding points to `dansk4pas-support-rate-limit`.

---

# Part 5: Create the Make support webhook

## Step 12: Create a custom webhook in Make

1. In Make, create a new scenario.
2. Add module:

```text
Webhooks → Custom Webhook
```

3. Create a webhook.
4. Copy the webhook URL.
5. Keep the webhook URL private.

Checkpoint:

- The custom webhook has a URL.
- The URL is copied somewhere safe.
- The URL is not in GitHub or the frontend.

---

## Step 13: Add Gmail to the Make scenario

1. In the Make scenario, add:

```text
Gmail → Send an Email
```

2. Connect:

```text
jahadclass@gmail.com
```

3. Configure:

To:

```text
{{1.destination}}
```

Subject:

```text
Support request from {{1.name}}
```

Reply-To:

```text
{{1.email}}
```

Body:

```text
Name: {{1.name}}
Email: {{1.email}}

{{1.message}}
```

Use Make’s field picker to select the webhook fields. The module number may not be `1` depending on the scenario layout.

The webhook body contains:

```json
{
  "name": "Visitor name",
  "email": "visitor@example.com",
  "message": "Support message",
  "destination": "support@dansk4pas.dk"
}
```

4. Save the scenario.
5. Turn the scenario on.

Checkpoint:

- Scenario is active.
- Gmail account is `jahadclass@gmail.com`.
- To field uses the webhook `destination`.
- Reply-To uses the webhook `email`.

---

# Part 6: Configure Worker secrets

## Step 14: Add SUPPORT_WEBHOOK_URL

1. Open the `dansk4pas-support` Worker.
2. Go to **Settings → Variables and Secrets**.
3. Create secret:

```text
SUPPORT_WEBHOOK_URL
```

4. Value:

```text
The Make custom webhook URL
```

5. Save.

Checkpoint:

- Secret name is exactly `SUPPORT_WEBHOOK_URL`.
- Value is the private Make webhook URL.

---

## Step 15: Add SUPPORT_WEBHOOK_TOKEN

1. Generate a random password using a password manager.
2. Use at least 32 random characters.
3. Create Worker secret:

```text
SUPPORT_WEBHOOK_TOKEN
```

4. Value:

```text
The random password
```

5. Save.

Checkpoint:

- Secret name is exactly `SUPPORT_WEBHOOK_TOKEN`.
- Value is a random password of at least 32 characters.
- The token is not in GitHub or the frontend.

The current Worker sends this token as a Bearer authorization header.

---

# Part 7: Add the Worker route

## Step 16: Add the Worker route

1. Open the Cloudflare zone for `dansk4pas.dk`.
2. Go to **Workers Routes**.
3. Add route:

```text
dansk4pas.dk/api/support*
```

4. Select Worker:

```text
dansk4pas-support
```

5. Save.

Checkpoint:

- Route is exactly `dansk4pas.dk/api/support*`.
- Worker is `dansk4pas-support`.
- The zone is `dansk4pas.dk`.

The DNS record for `dansk4pas.dk` should be proxied through Cloudflare, shown by the orange cloud.

---

# Part 8: Configure incoming support email

## Step 17: Configure Cloudflare Email Routing

1. In Cloudflare, open the `dansk4pas.dk` zone.
2. Open **Email**.
3. Open **Email Routing**.
4. Click **Get Started**.
5. Add destination:

```text
jahadclass@gmail.com
```

6. Verify the Gmail destination through the verification email.
7. Create custom address:

```text
support@dansk4pas.dk
```

8. Route it to:

```text
jahadclass@gmail.com
```

9. Enable Email Routing.

Cloudflare will add the required MX records.

Checkpoint:

- Destination `jahadclass@gmail.com` is verified.
- Custom address `support@dansk4pas.dk` exists.
- Custom address routes to `jahadclass@gmail.com`.
- Email Routing is enabled.

Do not create a one.com mailbox.

---

# Part 9: Test the complete support flow

## Step 18: Test the support form

1. Open:

```text
https://dansk4pas.dk
```

2. Open the support form.
3. Submit a real test message.
4. Check the Make scenario execution history.
5. Check:

```text
jahadclass@gmail.com
```

The test email should arrive in Gmail.

Checkpoint:

- Make scenario execution is successful.
- Gmail receives the support email.
- Email subject contains the visitor name.
- Reply-To is the visitor email.
- Email body contains the visitor message.

---

## Step 19: If the support test fails

If the form says:

```text
Support request could not be sent.
```

check:

1. Worker route `dansk4pas.dk/api/support*`
2. Worker secret `SUPPORT_WEBHOOK_URL`
3. Worker secret `SUPPORT_WEBHOOK_TOKEN`
4. KV binding `RATE_LIMIT`
5. Make scenario is active
6. Make webhook URL is correct
7. Gmail connection is active
8. Cloudflare Worker logs

If the form accepts the request but Gmail does not receive the email:

1. Check Make scenario execution history.
2. Check the Make Gmail module output.
3. Check Gmail spam.
4. Check Cloudflare Email Routing status.
5. Check custom address `support@dansk4pas.dk`.
6. Check destination `jahadclass@gmail.com`.

Do not leave the Worker in development fallback mode in production. The development fallback accepts support requests without actually delivering email.

---

# Part 10: Optional Firebase login and progress sync

The app works without Firebase. Without Firebase:

- guest progress stays in localStorage
- login/account sync is disabled
- authenticated progress synchronization is disabled

If you want login/account sync:

## Step 20: Create Firebase project

1. Create a Firebase project.
2. Enable **Email/Password** authentication.
3. Enable **Google** authentication.
4. Create Firestore.
5. Add authorized domains:

```text
dansk4pas.dk
www.dansk4pas.dk
```

## Step 21: Add Firebase environment variables to Pages

In Cloudflare Pages → Settings → Environment variables, add:

```text
VITE_FIREBASE_API_KEY
VITE_FIREBASE_AUTH_DOMAIN
VITE_FIREBASE_PROJECT_ID
VITE_FIREBASE_STORAGE_BUCKET
VITE_FIREBASE_MESSAGING_SENDER_ID
VITE_FIREBASE_APP_ID
```

Use the values from the Firebase web app configuration.

After adding the variables:

1. Redeploy the Pages project.
2. Test login.
3. Test progress synchronization.

Never put a Firebase service-account key or private credential in a `VITE_*` variable.

---

# Final checklist

- one.com domain registration remains active
- one.com nameservers point to Cloudflare
- Cloudflare zone status is Active
- Cloudflare Pages project deploys from GitHub branch main
- Build command is `npm run build`
- Output directory is `dist`
- `dansk4pas.dk` is a Pages custom domain
- `www.dansk4pas.dk` redirects to `dansk4pas.dk`
- HTTPS certificate is valid
- Worker route is `dansk4pas.dk/api/support*`
- Worker binding variable is `RATE_LIMIT`
- Worker secrets are configured
- Make scenario is active
- Gmail connection is `jahadclass@gmail.com`
- Email Routing custom address is `support@dansk4pas.dk`
- Email Routing destination is `jahadclass@gmail.com`
- Test support request arrives in Gmail
- Firebase is configured only if login/account sync is wanted

The one.com hosting plan is unnecessary. Keep one.com only for domain registration and renewal.
