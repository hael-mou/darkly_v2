# [High] Stored XSS - Session Cookie Theft Through Forum Posts

```bash
**Severity:** High
**Vulnerability Type:** Stored Cross-Site Scripting (XSS)
**Affected Asset:** Forum / User Sessions
**Attack Vector:** Authenticated User
```

# 01. Vulnerability Description

A Stored Cross-Site Scripting (XSS) vulnerability was identified in the forum functionality.

The application allows an authenticated user to submit forum content containing malicious JavaScript. This content is stored by the server and later rendered inside forum thread pages without proper HTML encoding or sanitization.

As a result, when another user visits the affected thread, the injected JavaScript executes within the application's origin and security context.

The vulnerability becomes particularly critical because the application runs an automated headless-browser bot authenticated as a higher-privileged account (`moderator`).

The investigation identified an attack chain involving three security weaknesses:

- **Stored XSS:** User-submitted content is rendered without proper output encoding.
- **Missing HttpOnly flag:** The session cookie can be accessed through JavaScript using `document.cookie`.
- **Broken Access Control:** The `/api/collect` endpoint allows unauthenticated users to retrieve previously collected data.

The following application endpoints are involved:

- **Injection Point:** `POST /forum/new`, field `content`.
- **Render Point:** `/forum/<id>`, where submitted content is displayed.
- **Exfiltration Endpoint:** `GET /api/collect`, which stores and exposes submitted data.

# 02. Manipulation Scenarios

The vulnerability can be reproduced using a normal authenticated student account.

**01. Inject malicious JavaScript**

Submit a forum post containing the following JavaScript payload in the `content` field:

```html
<script>fetch('/api/collect?c='+encodeURIComponent(document.cookie))</script>
```

**02. Store and execute the payload**

The application stores the submitted content and renders it inside the corresponding forum thread without properly encoding HTML characters.

Consequently, the browser interprets the injected content as executable JavaScript instead of displaying it as ordinary text.

**03. Trigger execution through the automated bot**

The application runs an automated headless-browser bot authenticated as a higher-privileged account.

During the investigation, the bot session was identified with:

- `login: moderator`
- `role: student`

When the bot visits the malicious forum thread, the injected JavaScript executes within the application's origin and accesses the bot's session cookie.

**04. Extract the session cookie**

The JavaScript reads `document.cookie` and sends the collected information to `/api/collect`.

This confirms that the session cookie is accessible to client-side JavaScript because the `HttpOnly` attribute is missing.

**05. Retrieve the collected information**

The `/api/collect` endpoint does not enforce authentication or authorization when returning collected data.

An unauthenticated user can therefore retrieve previously collected information, including captured session cookies.

**Evidence:** See the accompanying screenshots and exploit execution logs demonstrating JavaScript execution, cookie collection, and unauthorized access to the collected information.

# 03. Security Impact

### Technical Impact

An attacker with a normal authenticated account may exploit the stored XSS vulnerability to execute arbitrary JavaScript in the browser of users visiting the affected forum thread.

The consequences include:

- **Session Hijacking:** Theft of session JWTs belonging to users who visit the malicious thread.
- **Privileged Account Compromise:** Potential theft of sessions belonging to the automated moderator bot.
- **Unauthorized Access:** An attacker may replay a stolen session token to impersonate the affected account.
- **Privilege Escalation:** Depending on the permissions of the compromised account, the attacker may gain access to privileged functionality.
- **Unauthorized Data Disclosure:** The publicly accessible `/api/collect` endpoint exposes previously collected information without authentication.

The vulnerability is particularly dangerous because the automated bot provides an opportunity to execute the injected JavaScript within a privileged account's browser session.

# 04. Remediation Recommendations

**01. Implement Proper Output Encoding**

Encode all user-controlled content before rendering it inside HTML pages.

Escape special HTML characters such as `<`, `>`, `&`, `"`, and `'`. Use a templating engine with automatic HTML escaping enabled.

**02. Implement a Strict Content Security Policy**

Configure a restrictive Content Security Policy (CSP) to reduce the possibility of executing unauthorized JavaScript.

For example, use an appropriate `script-src` policy that restricts script execution to trusted sources and avoids unsafe inline scripts.

**03. Secure Session Cookies**

Configure session cookies with the following security attributes:

- `HttpOnly`: Prevent JavaScript from accessing session cookies.
- `Secure`: Ensure cookies are transmitted only over HTTPS.
- `SameSite`: Restrict cross-site cookie transmission according to the application's requirements.

**04. Implement Authentication and Authorization on `/api/collect`**

Ensure that the endpoint cannot be accessed or queried by unauthorized users.

Remove unnecessary debugging or telemetry functionality from production environments.

**05. Sanitize User-Submitted Content**

If the forum must support HTML content, use a trusted HTML sanitization library with a strict allowlist of permitted elements and attributes.

Do not rely exclusively on blacklisting dangerous HTML tags.

---

**Researcher:** Nassima Dahib And Hamza El Moudden
**Date:** [2026-11-28]