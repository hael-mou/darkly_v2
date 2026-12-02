
# Predictable Password Reset Token - MD5 Hash of User Email

<blockquote>
<pre style="white-space: pre-wrap;">
<strong>Vulnerability Type :</strong> Predictable Password Reset Token
<strong>OWASP              :</strong> A07_2025 - Identification and Authentication Failures
<strong>Affected Asset     :</strong> Password Reset Functionality
<strong>Attack Vector      :</strong> Unauthenticated User
</pre>
</blockquote>

# 01. Vulnerability Description
A predictable password reset token vulnerability was identified in the application's password recovery functionality.

The password reset token is generated using the MD5 hash of the user's email address instead of a cryptographically secure random value.

Since the email address is used as the sole input for token generation, the resulting reset token is predictable and can be independently calculated by anyone who knows the associated email address.

This design allows an attacker to potentially generate valid password reset tokens for other users without requiring access to their email inboxes.


# 02. Manipulation Scenarios

**<u># Step 01:</u>** Locate a forum article published by a student mentioning that the password reset token is generated using the MD5 hash of the user's email address.

![Screenshot 01](Resources/Screen1.png)

---

**<u># Step 02:</u>** Reuse the password reset URL obtained in the previous vulnerability:

`http://192.168.11.109:4942/reset-password?email=benjamin@student.42.tech&token=f1640a02eeccb971463836da7300b3ba`

---

**<u># Step 03:</u>** Calculate the MD5 hash of `benjamin@student.42.tech` and observe that the result matches the password reset token.

```text
    md5(benjamin@student.42.tech) = f1640a02eeccb971463836da7300b3ba
```

# 03. Security Impact
Full account takeover of any student account whose email address is known — no mailbox access required. Combined with the IDOR vulnerability exposing student email addresses through public profiles, this could potentially enable mass student account compromise. Staff and higher-privileged accounts remain protected by the separate SSO authentication mechanism.

# 04. Remediation Recommendations
- **Use Cryptographically Secure Random Tokens:** Generate password reset tokens using a cryptographically secure random number generator instead of hashing predictable user information.

- **Avoid Using Personal Information as Tokens:** Never derive security tokens directly from email addresses, usernames, or other predictable account attributes.

- **Enforce Token Expiration:** Ensure that password reset tokens expire after a short, defined period.

- **Implement Single-Use Tokens:** Invalidate reset tokens immediately after a successful password change.

- **Require Email Ownership Verification:** Require verification through the user's registered email address before allowing password changes.

# 05. Flag
![flag screen](Resources/flag.png)

---
**Researcher:** Hamza EL Moudden & Nassima Dahib <br/> 
**Date:** [2026-12-02]
