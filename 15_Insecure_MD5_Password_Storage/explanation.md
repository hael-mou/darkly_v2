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

**<u># Step 01:</u>** The script sets the target digest and the wordlist location:

```python
GUESS = "e99a18c428cb38d5f260853678922e03"
WORDLIST = "Resources/wordlist.txt"
```

The target is compared locally. The script does not make an HTTP request to the application.

---

**<u># Step 02:</u>** The script loads non-empty lines from the wordlist:

```python
with open(WORDLIST, "r", encoding="utf-8") as f:
    words = [line.strip() for line in f if line.strip()]
```

It also tracks the number of entries so that progress can be printed.

---

**<u># Step 03:</u>** For every candidate, the script calculates its MD5 digest:

```python
digest = hashlib.md5(word.encode()).hexdigest()
```

The word is encoded as UTF-8 because `hashlib.md5()` requires bytes.

---

**<u># Step 04:</u>** The script compares the calculated digest with the target:

```python
if GUESS == digest:
    print(f"\n\n[+] Matching candidate  : {word}")
    print(f"[+] MD5 hash            : {digest}")
    print("[+] Audit completed successfully.")
    return
```

The repository wordlist contains the candidate `abc123`, and its MD5 digest is:

```text
abc123 -> e99a18c428cb38d5f260853678922e03
```

Therefore, `abc123` is the matching plaintext candidate.

# 03. How the Script Works

1. Prints an audit header.
2. Loads `Resources/wordlist.txt` with UTF-8 encoding.
3. Removes empty entries and stores each candidate.
4. Iterates through the candidates.
5. Prints a progress line with the current candidate number and value.
6. Calculates `hashlib.md5(word.encode()).hexdigest()` for the candidate.
7. Compares the result to `GUESS`.
8. Stops at the first exact match.
9. Reports the candidate and digest.

A delay of 0.1 seconds is added after each hash calculation:

```python
sleep(0.1)
```

This only slows the local audit output. It does not provide cryptographic protection or affect the hash comparison.

# 04. Security Impact

MD5 password hashes are vulnerable to offline guessing. An attacker who obtains the password database or a leak of stored hashes can test large candidate lists without contacting the application login endpoint.

Additional risks include:

- Fast guessing of common passwords.
- Precomputed rainbow-table attacks.
- Reuse of unsalted hashes across multiple accounts.
- Credential stuffing when users reuse the password elsewhere.
- No effective protection if a password database is disclosed.

# 05. Remediation Recommendations

- Replace MD5 password storage with a modern password-hashing algorithm such as Argon2id, scrypt, or bcrypt.
- Use a unique, cryptographically random salt for every password.
- Configure the password-hashing function with an appropriate memory, CPU, and iteration cost.
- On login, transparently migrate existing passwords to the secure algorithm after successful authentication.
- Enforce strong and unique passwords.
- Invalidate affected credentials and require password resets if stored hashes may have been exposed.
- Do not implement custom password-hashing logic.

# 06. Expected Result

A successful run prints:

```text
[+] Matching candidate  : abc123
[+] MD5 hash            : e99a18c428cb38d5f260853678922e03
[+] Audit completed successfully.
```

The flag stored in `15_Insecure_MD5_Password_Storage/flag` confirms the exercise result:

```text
FLAG{md5_1s_4_n4m3pl4t3_n0t_4_l0ck}
```

If the target is not present in the supplied wordlist, the script prints that no matching candidate was found.

---
**Researcher:** Hamza EL Moudden & Nassima Dahib <br/>
**Date:** [2026-12-02]
