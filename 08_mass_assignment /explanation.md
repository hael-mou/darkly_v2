
# Mass Assignment - Unauthorized Privilege Escalation Through Profile Update

<blockquote>
<pre style="white-space: pre-wrap;">
<strong>Vulnerability Type :</strong> Mass Assignment
<strong>OWASP              :</strong> A04_2025 - Insecure Design
<strong>Affected Asset     :</strong> User Profile API
<strong>Attack Vector      :</strong> Authenticated Student
</pre>
</blockquote>

# 01. Vulnerability Description
A Mass Assignment vulnerability was identified in the application's profile update functionality.

The application allows authenticated users to update their profile through the `PATCH /api/profile` endpoint.

However, the server does not properly restrict which fields users are allowed to modify. As a result, a student can submit a request containing a privileged field such as `role`.

The server accepts the modified value and updates the user's role without checking whether the user is authorized to perform this change.

This allows a student to increase their privileges and gain access to the Staff Area.

# 02. Manipulation Scenarios
**<u># Step 01:</u>** Log in as a student account with minimal privileges. Inspect the `robots.txt` file and identify the `/staff` path, which indicates the existence of a restricted Staff Area.

![Screenshot 0](Resources/Screen0.png)


---

**<u># Step 02:</u>** Navigate to the `/staff` section and identify a hint suggesting the use of the `PATCH /api/profile` endpoint.

![Screenshot 02](Resources/Screen1.png)

---

**<u># Step 03:</u>** Send a normal `PATCH /api/profile` request using the authenticated student session, with a request body containing the privileged field:

```http
    PATCH /api/profile HTTP/1.1
    Content-Type: application/json
    Cookie: session=<student session>

    {"role":"cadet"}
```
---

**<u># Step 04:</u>** Observe that the server returns `200 OK` and applies the role change. The Staff Area is now accessible, and the flag is displayed.

![Screenshot 03](Resources/Screen2.png)
![Screenshot 04](Resources/Screen3.png)


# 03. Security Impact
An attacker with a normal student account can change their role to staff without authorization, resulting in privilege escalation and unauthorized access to staff-only resources.

# 04. Remediation Recommendations
- **Restrict Modifiable Fields:** Allow users to update only approved profile fields and prevent changes to sensitive fields such as `role`.

- **Implement Server-Side Authorization:** Check whether the user has permission to modify each requested field.

- **Use an Allowlist:** Define exactly which fields can be updated through the profile API.

- **Protect Privileged Attributes:** Ensure that roles and permissions can only be changed by authorized administrators.

- **Validate API Requests:** Reject requests containing unauthorized or unexpected fields.

- **Test Access Controls:** Regularly test profile update endpoints using accounts with different permission levels.

---
**Researcher:** Hamza EL Moudden & Nassima Dahib <br/> 
**Date:** [2026-12-02]

