
# [High] IDOR - Unauthorized Access to Private User Information Through Profile
```bash
**Severity:** High
**Vulnerability Type:** Insecure Direct Object Reference (IDOR)
**Affected Asset:** User Profile
**Attack Vector:** Authenticated User
```

# 01. Vulnerability Description

An Insecure Direct Object Reference (IDOR) vulnerability
was identified in the user profile functionality.

The application allows an authenticated user to access
private profile information belonging to another user
without properly verifying whether the requesting user
has permission to access that information.

As a result, a normal authenticated user can view
sensitive information associated with other accounts.


# 02. Manipulation Scenarios
...[use screenshot]

# 03. Security Impact

### Technical Impact

An attacker with a normal authenticated account
may access private information belonging to other users
without authorization.

- Violation of user privacy.
- Unauthorized disclosure of sensitive information.
- Potential exposure of multiple user accounts.
- Loss of user trust.
- Potential privacy and regulatory compliance issues.


# 04. Remediation Recommendations

**01. Implement Server-Side Authorization**

Verify that the authenticated user has permission
to access the requested profile information.

**02. Enforce Object-Level Access Control**

Ensure that every request involving a user resource
includes an authorization check based on ownership
or explicitly granted permissions.

**03. Restrict Sensitive Information**

Return only the information that the requesting user
is authorized to access.

**04. Apply Deny-by-Default Access Controls**

Requests without explicit authorization should
be denied by default.

---

**Researcher:** [Researcher Name]
**Date:** [YYYY-MM-DD]
