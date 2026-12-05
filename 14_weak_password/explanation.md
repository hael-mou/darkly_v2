# Weak Password - Password Guessing Due to Weak Credentials and Missing Rate Limiting

<blockquote>
<pre style="white-space: pre-wrap;">
<strong>Vulnerability Type :</strong> Weak Password / Missing Rate Limiting
<strong>OWASP              :</strong> A07_2025 - Identification and Authentication Failures
<strong>Affected Asset     :</strong> Login Functionality
<strong>Attack Vector      :</strong> Unauthenticated User
</pre>
</blockquote>

# 01. Vulnerability Description

A weak-password vulnerability was identified in the application's authentication functionality.

During the investigation, a public forum post belonging to the account `jdoe` revealed that the user had never changed their initial registration password. The post also indicated that the password was short and predictable.

Based on this information, a password-guessing attack was conducted using a wordlist containing common passwords collected from publicly available sources.

The login endpoint did not appear to enforce effective rate limiting or account lockout during testing, allowing multiple password attempts without being blocked.

Combining predictable credentials with insufficient protection against automated login attempts makes user accounts vulnerable to password-guessing attacks.

# 02. Manipulation Scenarios

**<u># Step 01:</u>** During the application reconnaissance, inspect the public forum and identify a post published by the target account `jdoe`.

The user explicitly mentions that they have never changed their registration password and that it is short and predictable.

The comments also highlight that the password may be vulnerable to dictionary-based guessing.

This information provides an initial lead for investigating the account's password security.

![Screenshot 01](Resources/screen1.png)

---

**<u># Step 02:</u>** Based on the information collected from the forum post, prepare a wordlist containing common passwords from publicly available sources.

Use the target account's identity:

`jdoe@student.42.tech`

The objective is to test whether the account uses one of the commonly known passwords.


---

**<u># Step 03:</u>** Test the login functionality by submitting multiple password candidates against the authentication endpoint.

During the testing, observe that the application continues accepting login attempts without enforcing an effective rate limit or temporarily blocking repeated failed attempts.

This allows the password-guessing process to continue automatically.


---

**<u># Step 04:</u>** Continue testing the password candidates until a valid credential is identified.

Use the discovered credential to authenticate through the normal login functionality and verify that access to the account is successfully granted.


# 03. Security Impact

An attacker could exploit weak and predictable passwords to gain unauthorized access to user accounts through automated password guessing.

The absence of effective rate limiting or account lockout makes these attacks easier to perform by allowing repeated authentication attempts.

Successful account compromise may expose private user information and allow attackers to perform actions using the victim's account privileges.

# 04. Remediation Recommendations

- **Enforce Strong Password Requirements:** Encourage long, unique passwords and prevent the use of commonly known or compromised passwords.

- **Implement Rate Limiting:** Restrict the number of failed authentication attempts within a defined time period.

- **Apply Account Protection:** Introduce progressive delays or temporary account lockout after repeated failed login attempts.

- **Monitor Authentication Attempts:** Detect and log unusual login activity, including repeated failed attempts against individual accounts.

- **Implement Multi-Factor Authentication:** Require an additional authentication factor to reduce the impact of compromised passwords.

- **Protect User Information:** Avoid exposing information in public posts or application features that could help attackers predict users' passwords.

---

**Researcher:** Hamza EL Moudden & Nassima Dahib <br/>
**Date:** [2026-12-02]