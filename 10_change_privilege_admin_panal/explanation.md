# Privilege Escalation via PocketBase - Leaked Static Administrator Credentials

<blockquote>
<pre style="white-space: pre-wrap;">
<strong>Vulnerability Type :</strong> Security Misconfiguration
<strong>OWASP              :</strong> A02_2025 - Security Misconfiguration
<strong>Affected Asset     :</strong> PocketBase Admin Console / Database
<strong>Attack Vector      :</strong> Authenticated User
</pre>
</blockquote>

# 01. Vulnerability Description
A security misconfiguration was identified in the application's PocketBase backend administration console.

The administrator credentials were exposed through a previously identified XXE vulnerability. Additionally, the application reveals the internal PocketBase administration address through the `x-pocketbase` header:
`http://localhost:8090/_/`

Using the leaked credentials, it is possible to access the PocketBase administration console and gain access to all users and database collections.

The console also allows modification of user records, including changing account privileges to `god`.

As a result, an attacker can bypass the application's normal permission system and gain complete control over the backend database.

# 02. Manipulation Scenarios
**<u># Step 01:</u>** Use the administrator credentials obtained through the previous XXE vulnerability to access the PocketBase administration console. The `x-pocketbase` header reveals the backend administration address.

`http://localhost:8090/_/`

![Screenshot 01](Resources/screen1.png)

---
**<u># Step 02:</u>** Access the users collection and observe that the administration console allows viewing and modifying user records.

![Screenshot 02](Resources/screen2.png)

---
**<u># Step 03:</u>** Modify your own user record and change the role to `god`. Observe that the application accepts the modification and grants the account the highest privilege level.

![Screenshot 03](Resources/screen3.png)
![Screenshot 04](Resources/screen4.png)

---

**<u># Step 04:</u>** Enumerate the available database collections and locate the `internal_audit` collection, which contains the challenge flag.

![Screenshot 05](Resources/flag.png)

# 03. Security Impact
Leaked static admin credentials combined with an accessible backend administration console may give an attacker full database control, bypassing the application's normal role restrictions.

# 04. Remediation Recommendations
- **Rotate Compromised Credentials:** Immediately replace leaked administrator credentials and invalidate existing sessions.

- **Apply Least Privilege:** Give administrative accounts only the permissions required for their responsibilities.

- **Monitor Administrative Access:** Log and monitor administrative logins, database operations, and user privilege changes.

- **Restrict Backend Exposure:** Never expose the PocketBase administration console to untrusted networks. Bind it to localhost and restrict remote access to authorized administrators.

- **Use Strong Admin Credentials:** Use strong, unique administrator credentials and store them securely.

- **Protect Sensitive Secrets:** Never expose backend administrator credentials through application endpoints, configuration files, or responses.

---
**Researcher:** Hamza EL Moudden & Nassima Dahib <br/> 
**Date:** [2026-12-02]