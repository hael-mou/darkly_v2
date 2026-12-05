# Insecure Password Storage - MD5 Hash Cracking

<blockquote>
<pre style="white-space: pre-wrap;">
<strong>Vulnerability Type :</strong> Insecure Password Storage
<strong>OWASP              :</strong> A04_2025 - Cryptographic Failures
<strong>Affected Asset     :</strong> Stored Password Hash
<strong>Attack Vector      :</strong> Authenticated or Local Information
</pre>
</blockquote>

# 01. Vulnerability Description
The application stores at least one password using MD5 rather than a modern password-hashing function.
The exercise provides a known MD5 digest:
```text
e99a18c428cb38d5f260853678922e03
```

MD5 is fast and deterministic. It does not include a per-password salt, so the same password always produces the same digest and an attacker can test candidate passwords with an offline hash comparison. If the candidate comes from a wordlist and its MD5 result matches the stored digest, the candidate is the original password.

# 02. Manipulation Scenarios

1. **Finding the Password Hash:** While exploring the admin panel, I accessed the Users section and found a stored password hash for a user account.
![Screenshot 01](Resources/Screen1.png)

2. **Identifying the Hash Type:** After examining the hash format, I suspected that it was an MD5 hash.

3. **Testing the Hash:** I used an MD5 hash-cracking tool with a wordlist to test possible passwords against the stored hash.
   The tool successfully found a matching password, confirming that the MD5 hash could be cracked using a wordlist.
![Screenshot 02](Resources/Screen2.png)


# 03. Security Impact
MD5 password hashes are vulnerable to offline guessing. An attacker who obtains the password database or a leak of stored hashes can test large candidate lists without contacting the application login endpoint.

# 04. Remediation Recommendations

- Replace MD5 password storage with a modern password-hashing algorithm such as Argon2id, scrypt, or bcrypt.
- Use a unique, cryptographically random salt for every password.
- Configure the password-hashing function with an appropriate memory, CPU, and iteration cost.
- On login, transparently migrate existing passwords to the secure algorithm after successful authentication.
- Enforce strong and unique passwords.
- Invalidate affected credentials and require password resets if stored hashes may have been exposed.
- Do not implement custom password-hashing logic.

---
**Researcher:** Hamza EL Moudden & Nassima Dahib <br/>
**Date:** [2026-12-02]
