
# Weak JWT Signing Secret - Hardcoded and Predictable JWT Secret

<blockquote>
<pre style="white-space: pre-wrap;">
<strong>Vulnerability Type :</strong> Weak JWT Signing Secret
<strong>OWASP              :</strong> A04_2025 - Cryptographic Failures
<strong>Affected Asset     :</strong> Authentication / JWT Tokens
<strong>Attack Vector      :</strong> Authenticated User
</pre>
</blockquote>

# 01. Vulnerability Description
A weak JWT signing secret vulnerability was identified in the application's authentication mechanism.

A comment in the application's HTML source code reveals the JWT signing secret as `42network`.

The application's JWT tokens use the HS256 signing algorithm, and the discovered secret allows the signature of an existing session token to be successfully verified.

As a result, an attacker who discovers this secret may be able to forge JWT tokens and manipulate token claims, potentially bypassing authentication and authorization controls.


# 02. Manipulation Scenarios
**<u># Step 01:</u>** Inspect the application's HTML source code and identify a comment revealing the JWT signing secret as `42network`.

![Screenshot 01](Resources/Screen1.png)

---

**<u># Step 02:</u>** Obtain a session JWT after logging in using the password reset vulnerability and verify its signature using the discovered secret `42network`. Observe that the signature is valid and the decoded token contains the user's identity and authorization claims.

Session JWT:

`eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ6NHAxY254NDdtZnk1MGYiLCJsb2dpbiI6Impkb2UiLCJyb2xlIjoic3R1ZGVudCIsImV4cCI6MTc5Njg1NDIzN30._SxBTFmZ3lh7hyZgAN7rfapudidWMit0M7zbKJa_ob0`

The signature verification confirms that the discovered secret `42network` is used to sign the application's JWT tokens.

![Screenshot 02](Resources/Screen2.png)

# 03. Security Impact
An attacker can impersonate any user at any privilege level without credentials by forging valid JWT tokens using the exposed signing secret.

# 04. Remediation Recommendations
- **Use a Strong Secret:** Replace the weak secret with a long, randomly generated secret that is difficult to guess.

- **Remove Hardcoded Secrets:** Never put JWT secrets in HTML comments, frontend code, or publicly accessible files.

- **Store Secrets Securely:** Keep JWT secrets on the server in a secure location where users cannot access them.

- **Change the Compromised Secret:** Replace the exposed secret immediately and invalidate all existing tokens signed with it.

- **Validate JWT Claims:** Always check the token's expiration time, issuer, audience, and user permissions before accepting it.

- **Implement Proper Authorization:** Check user permissions on the server for every protected action instead of trusting the information inside the JWT alone.

---
**Researcher:** Hamza EL Moudden & Nassima Dahib <br/> 
**Date:** [2026-12-02]
