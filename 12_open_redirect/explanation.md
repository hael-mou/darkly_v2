# Open Redirect - Arbitrary External Redirect Through the Redirect Endpoint

<blockquote>
<pre style="white-space: pre-wrap;">
<strong>Vulnerability Type :</strong> Open Redirect
<strong>OWASP              :</strong> A01_2025 - Broken Access Control
<strong>Affected Asset     :</strong> Redirect Endpoint
<strong>Attack Vector      :</strong> Unauthenticated User
</pre>
</blockquote>

# 01. Vulnerability Description
An open redirect vulnerability was identified in the application's `/redirect` endpoint.
The endpoint accepts the destination supplied in the `next` query parameter and sends the user to that location. The application does not appear to restrict the destination to a trusted host or to an internal application route.
As a result, an attacker can create a link that begins on the trusted application domain but redirects the visitor to an arbitrary external website.

# 02. Manipulation Scenarios
1. **Finding the Redirect Endpoint :** While checking the application's HTML source code, I found an external redirect link in the website's footer. The link uses the `http://localhost:4942/redirect?next=https://42.tech`.
2. **Testing the Redirect :** I changed the `next` parameter to different websites, such as Google and YouTube, to check if external redirects were allowed.
3. **Confirming the Vulnerability :** After testing several websites, I confirmed that there is no domain restriction. The endpoint can redirect users to any external URL.

# 03. Security Impact
Open redirects can support phishing and trust-abuse attacks. A victim may see a link on the legitimate application domain and be redirected without realizing that the final destination is external.
Depending on the application flow, the technique may also enable chained attacks involving OAuth callback manipulation, bypasses of redirect allowlists, or the forwarding of sensitive URL parameters.

# 04. Remediation Recommendations

- Allow redirects only to a strict list of trusted relative paths or approved destinations.
- Prefer opaque route identifiers and resolve them on the server.
- Reject absolute URLs and protocol-relative URLs unless they are explicitly required.
- For external redirects, add an explicit warning or confirmation page.
- Validate the redirect destination server-side before issuing the redirect response.

---
**Researcher:** Hamza EL Moudden & Nassima Dahib <br/>
**Date:** [2026-12-05]
