
# Reflected XSS - HTML Injection Through Newsletter Subscription

<blockquote>
<pre style="white-space: pre-wrap;">
<strong>Vulnerability Type :</strong> Reflected Cross-Site Scripting (XSS)
<strong>OWASP              :</strong> A05_2025 - Injection
<strong>Affected Asset     :</strong> Newsletter Subscription
<strong>Attack Vector      :</strong> Unauthenticated User
</pre>
</blockquote>

# 01. Vulnerability Description
A Reflected Cross-Site Scripting (XSS) vulnerability was identified in the newsletter subscription functionality.

When a user submits an email address through the newsletter form, the application redirects to a URL containing the submitted email address as a query parameter.

The application then displays this parameter in the response message without properly escaping user-controlled HTML content.

As a result, an attacker may be able to inject HTML or JavaScript into the response page, potentially affecting users who visit a specially crafted URL.

# 02. Manipulation Scenarios
**<u># Step 01:</u>** Navigate to the newsletter subscription form and submit an email address(1). Observe that the application redirects to a URL containing the submitted email address and displays it in the response message(2)(3).

![Screenshot 01](Resources/Screen1.png)

---

**<u># Step 02:</u>** Replace the email address with HTML content and observe that the application renders the injected HTML in the response message instead of displaying it as plain text.

![Screenshot 02](Resources/Screen2.png)

---

**<u># Step 03:</u>** Confirm that user-controlled HTML is reflected in the page response. This behavior may allow an attacker to craft and share a malicious URL containing a JavaScript payload, potentially triggering XSS when another user visits the link.

Example URL pattern:

`http://localhost:4942/newsletter?email={HTML_OR_SCRIPT_PAYLOAD}&msg=subscribed`

# 03. Security Impact
An attacker can send a specially crafted URL to a victim and potentially execute JavaScript in the victim's browser when the page is opened.

- Execution of malicious JavaScript in the victim's browser.
- Potential theft of accessible session information.
- Unauthorized actions performed within the victim's session.
- Manipulation of page content.
- Phishing attacks through injected content.

# 04. Remediation Recommendations

- **Escape User Input:** Display user-provided values as plain text instead of rendering them as HTML.

- **Validate Input:** Accept only valid email addresses in the newsletter form.

- **Use Safe Output Methods:** Use secure methods that automatically escape HTML characters when displaying user input.

- **Avoid Direct HTML Rendering:** Never insert user-controlled data directly into HTML content.

- **Implement Content Security Policy (CSP):** Configure a CSP to reduce the impact of injected scripts.

- **Test User Input:** Test all input fields and URL parameters to ensure that HTML and JavaScript are not executed.

---
**Researcher:** Hamza EL Moudden & Nassima Dahib <br/> 
**Date:** [2026-12-02]
