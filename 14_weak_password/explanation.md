# Weak Password - Login Password Guessing

<blockquote>
<pre style="white-space: pre-wrap;">
<strong>Vulnerability Type :</strong> Weak Password / Brute-Forceable Credentials
<strong>OWASP              :</strong> A07_2025 - Identification and Authentication Failures
<strong>Affected Asset     :</strong> Login Functionality
<strong>Attack Vector:</strong> Unauthenticated User
</pre>
</blockquote>

# 01. Vulnerability Description

A weak-password vulnerability was identified in the login functionality.

The application account `jdoe@student.42.tech` can be tested against a local list of common passwords. The script has no indication that the login endpoint implements effective rate limiting or account lockout. Instead, it attempts every password in the supplied wordlist until the server indicates that a login was accepted.

This demonstrates that predictable or commonly reused passwords make account compromise possible through automated password guessing.

# 02. Manipulation Scenarios

**<u># Step 01:</u>** The script defines the target, account identity, and password-list location:

```python
URL           = "http://localhost:4942"
EMAIL         = "jdoe@student.42.tech"
PASSWORD_LIST = "passwords.txt"
```

The password file is read relative to the script directory through:

```python
with open("Resources/" + PASSWORD_LIST, "r") as f:
```

The file contains 199 sample passwords.

---

**<u># Step 02:</u>** The script removes surrounding whitespace from every list entry:

```python
passwords = [line.strip() for line in f.readlines()]
```

Blank lines or unexpected whitespace do not become passwords.

---

**<u># Step 03:</u>** For every candidate, the script sends a login POST request:

```python
response = requests.post(
    f"{URL}/login",
    data={
        "identity": EMAIL,
        "password": password
    },
    timeout=5,
    allow_redirects=True
)
```

The values are submitted as form data, which matches the login page's HTML form submission style.

---

**<u># Step 04:</u>** The script uses the following success heuristic:

```python
if response.status_code == 200 \
    and "/login" not in response.url:
```

The request must return `200 OK`, and the final URL must no longer contain `/login`. This indicates that automatic redirects reached an authenticated page.

When both conditions are true, the script prints the candidate:

```text
[+] Password found: <password>
```

# 03. How the Script Works

1. Loads every password from `Resources/passwords.txt`.
2. Prints the number of loaded candidates.
3. Iterates through the list using `enumerate(..., start=1)`.
4. Updates the terminal status line to show the current candidate and progress.
5. Sends the identity and password as form data to `/login`.
6. Enables redirect following with `allow_redirects=True`.
7. Checks the HTTP status and final redirected URL.
8. Stops and prints the first candidate that appears to succeed.

The script does not extract or print a challenge flag. Its result is the discovered account password.

# 04. Important Parameters and Techniques

- **Identity:** `jdoe@student.42.tech`
- **Request type:** HTTP POST
- **Content type:** Form data through `data={...}`
- **Timeout:** Five seconds per attempt
- **Redirect handling:** Enabled
- **Success check:** HTTP `200` with a final URL outside `/login`
- **Wordlist:** `Resources/passwords.txt`

The script's success check depends on application redirect behavior. The application must redirect to a post-login page for the check to identify success correctly.

# 05. Security Impact

An attacker could gain access to the account if one of the tested common passwords is valid. With a valid session, the attacker may access account information and any functionality authorized for the account. Repeated guessing also wastes server resources and may expose accounts to lockout denial of service if weak lockout protections exist.

# 06. Remediation Recommendations

- Require long, unique passwords and prevent known/common-password passwords.
- Enable secure account lockout or progressive delays.
- Apply IP and account-level rate limiting.
- Detect and alert on repeated failed login attempts.
- Use multi-factor authentication for sensitive accounts.
- Implement secure password hashing with a modern password-hashing algorithm and unique salts.
- Do not allow many password attempts from a single account or source.

# 07. Expected Result

A successful run updates the status line and prints:

```text
[+] Password found: <matching password>
```

If no candidate succeeds, the script prints:

```text
[-] Password not found in the provided list
```

The script can only report passwords present in `Resources/passwords.txt`; a failed run means that the wordlist did not contain a successful candidate or that the server success heuristic did not match the application's response.

---
**Researcher:** Hamza EL Moudden & Nassima Dahib <br/>
**Date:** [2026-12-02]
