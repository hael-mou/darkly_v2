
# Insecure Password Reset Implementation - Password Reset Token Exposure and Missing Email Verification

<blockquote>
<pre style="white-space: pre-wrap;">
<strong>Vulnerability Type :</strong> Insecure Password Reset Implementation
<strong>OWASP              :</strong> A07_2025 (Identification and Authentication Failures)
<strong>Affected Asset     :</strong> Password Reset Functionality
<strong>Attack Vector      :</strong> Unauthenticated User
</pre>
</blockquote>

# 01. Vulnerability Description

An insecure password reset implementation was identified in the application's password recovery functionality.

The application allows a user to submit an email address through the password reset page and redirects directly to the password change page without requiring an explicit email ownership verification step.

Additionally, the password reset token is exposed in the URL as a query parameter, alongside the email address associated with the account.

As a result, the password reset process may allow unauthorized password changes if the reset token is generated or exposed without proper verification and protection.

# 02. Manipulation Scenarios

**<u># Step 01:</u>** Navigate to the password reset functionality and submit the email address associated with the target account.

![Screenshot 01](Resources/Screen1.png)

---

**<u># Step 02:</u>** Observe that the application redirects directly to the password change page. The URL exposes the account email address and password reset token through query parameters, as illustrated below:

```text
http://192.168.11.109:4942/reset-password?email=benjamin@student.42.tech&token=f1640a02eeccb971463836da7300b3ba
```

![Screenshot 02](Resources/Screen2.png)

---

**<u># Step 03:</u>** Enter a new password and submit the password change form. Observe that the application successfully updates the account password.

![Screenshot 03](Resources/Screen3.png)

---

# 03. Security Impact
Full account takeover of any student account whose email address is known — no mailbox access required. Combined with the IDOR vulnerability exposing student email addresses through public profiles, this could potentially enable mass student account compromise. Staff and higher-privileged accounts remain protected by the separate SSO authentication mechanism.

# 04. Remediation Recommendations

- **Implement Email Ownership Verification:** Require users to verify ownership of their email address through a secure, one-time password reset link before allowing password changes.

- **Generate Cryptographically Secure Reset Tokens:** Use unpredictable, cryptographically secure tokens with sufficient entropy.

- **Protect Reset Tokens:** Avoid exposing sensitive reset tokens in URLs where possible. Prefer secure reset mechanisms that minimize token exposure.

- **Enforce Token Expiration:** Ensure that password reset tokens expire after a short, defined period.

- **Implement Single-Use Tokens:** Invalidate each reset token immediately after a successful password change.

- **Bind Tokens to User Accounts:** Ensure that each reset token is securely associated with the intended account and cannot be reused for another account.

- **Apply Rate Limiting:** Limit password reset requests to prevent abuse and automated token generation attempts.

---
**Researcher:** Hamza EL Moudden & Nassima Dahib <br/> 
**Date:** [2026-12-02]