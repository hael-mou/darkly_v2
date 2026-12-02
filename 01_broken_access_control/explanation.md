
# IDOR - Unauthorized Access to Private User Information Through Profile

<blockquote>
<pre style="white-space: pre-wrap;">
<strong>Vulnerability Type :</strong> Broken Access Control (IDOR)
<strong>OWASP              :</strong> A01_2025
<strong>Affected Asset     :</strong> User Profile
<strong>Attack Vector      :</strong> Authenticated User
</pre>
</blockquote>


# 01. Vulnerability Description
```
An Insecure Direct Object Reference (IDOR) vulnerability 
was identified in the user profile functionality.

The application allows an authenticated user to access
private profile information belonging to another user
without properly verifying whether the requesting user
has permission to access that information.

As a result, a visitor user can view
sensitive information associated with other accounts.
```

# 02. Manipulation Scenarios
**<u># Step 01:</u>** Access the application as an unauthenticated visitor and navigate to the **Forum** section from the main navigation bar. Observe that multiple articles are publicly accessible, including discussions containing potentially sensitive information such as maintenance schedules and internal operational issues.

![Screenshot 01](Resources/Screen1.png)

---

**<u># Step 02:</u>** Open a forum article and locate the **"View Profile"** link associated with its author.

![Screenshot 02](Resources/Screen2.png)

---

**<u># Step 03:</u>** Click the **"View Profile"** link associated with the user **Wil**. The application redirects the unauthenticated visitor to Wil's profile, where the **Private note** section is displayed and accessible without requiring authentication or ownership of the profile.

![Screenshot 03](Resources/Screen3.png)

# 03. Security Impact
An unauthenticated attacker (visitor) may access private information belonging to other users without authorization.

- Violation of user privacy.
- Unauthorized disclosure of sensitive information.
- Potential exposure of multiple user accounts.
- Increased risk of targeted phishing and social engineering attacks.
- Potential misuse of disclosed personal information.
- Exposure of information that could facilitate further attacks.
- Bypass of intended profile visibility restrictions.
- Loss of user trust and confidence.

# 04. Remediation Recommendations
- **Enforce Authentication Requirements:** Ensure that private user profile information is accessible only to authenticated users.

- **Implement Server-Side Authorization:** Verify that every request to access private profile information is properly authorized on the server side.

- **Enforce Object-Level Access Control:** Ensure that users can only access profile information they own or have explicitly been granted permission to view.

- **Apply Deny-by-Default Access Controls:** Deny access to private resources unless explicit authorization has been granted.

- **Restrict Sensitive Information Exposure:** Ensure that private profile information is never exposed to unauthorized visitors through public pages, API responses, or direct links.

- **Perform Access Control Testing:** Regularly test authentication and authorization mechanisms to identify and prevent unauthorized access to private user information.

---
**Researcher:** Hamza EL Moudden & Nassima Dahib <br/> 
**Date:** [2026-12-02]