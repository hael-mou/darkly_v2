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

**<u># Step 01:</u>** The script defines the application URL and a demonstration external destination:

```python
URL      = "http://localhost:4942"
EVIL_URL = "https://pestgame.com/"
```

---

**<u># Step 02:</u>** The script constructs the vulnerable redirect URL:

```python
link = f"{URL}/redirect?next={EVIL_URL}"
```

The resulting link is:

```text
http://localhost:4942/redirect?next=https://pestgame.com/
```

Opening this URL sends the browser through the application's redirect endpoint and on to the external value supplied in `next`.

---

**<u># Step 03:</u>** The script prints the link for manual use:

```python
print(f"[+] open the link to see the result :P")
print(f"[+] Link: {link}")
```

The script does not send an HTTP request. It is a link generator that demonstrates the redirect behavior in a browser.

# 03. How the Script Works

1. Imports `re`, `requests`, and `unquote`, although this version of the script does not use those imports.
2. Sets `URL` to `http://localhost:4942`.
3. Sets `EVIL_URL` to `https://pestgame.com/`.
4. Builds `/redirect?next=` with the external URL appended.
5. Prints instructions and the complete redirect link.

# 04. Security Impact

Open redirects can support phishing and trust-abuse attacks. A victim may see a link on the legitimate application domain and be redirected without realizing that the final destination is external.

Depending on the application flow, the technique may also enable chained attacks involving OAuth callback manipulation, bypasses of redirect allowlists, or the forwarding of sensitive URL parameters.

# 05. Remediation Recommendations

- Allow redirects only to a strict list of trusted relative paths or approved destinations.
- Prefer opaque route identifiers and resolve them on the server.
- Reject absolute URLs and protocol-relative URLs unless they are explicitly required.
- For external redirects, add an explicit warning or confirmation page.
- Validate the redirect destination server-side before issuing the redirect response.

# 06. Expected Result

Running the script prints a URL similar to:

```text
[+] open the link to see the result :P
[+] Link: http://localhost:4942/redirect?next=https://pestgame.com/
```

Opening the URL in a browser should navigate from the local application endpoint to `https://pestgame.com/`. The external destination in the output demonstrates that the `next` parameter is not restricted to local application routes.

---
**Researcher:** Hamza EL Moudden & Nassima Dahib <br/>
**Date:** [2026-12-02]
