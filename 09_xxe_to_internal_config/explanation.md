# [High] XML External Entity (XXE) - Internal Configuration Disclosure Through Agenda Import

```bash
**Severity:** High
**Vulnerability Type:** XML External Entity (XXE) Injection
**Affected Asset:** Agenda XML Import / Internal Configuration
**Attack Vector:** Authenticated User
```

# 01. Vulnerability Description

An XML External Entity (XXE) vulnerability was identified in the agenda import functionality.

The application allows authenticated users to upload XML files through the `/agenda/import` endpoint.

During the investigation, it was discovered that the XML parser processes external entity declarations without properly restricting external resource resolution.

As a result, an authenticated user can submit a specially crafted XML document containing an external entity referencing an internal application endpoint.

The XML parser resolves the external entity and includes the retrieved content inside the imported agenda event.

This allows an attacker to access internal configuration information that should not be exposed to normal users.

The investigation confirmed that the application uses an XML parser with external entity processing enabled. Internal comments also indicate that the application uses Python's standard XML parser and that migration to `defusedxml` was previously reported but not implemented.

# 02. Manipulation Scenarios

The vulnerability can be reproduced using a normal authenticated student account.

**01. Identify the XML import functionality**

Navigate to the Agenda section and identify the XML import functionality.

The application accepts XML files through:

`POST /agenda/import`

**02. Prepare a malicious XML document**

Create an XML document containing an external entity referencing the internal configuration endpoint:

```xml
<?xml version="1.0"?>
<!DOCTYPE agenda [
    <!ENTITY file SYSTEM "http://localhost:4942/internal/config">
]>
<agenda>
    <event>
        <title>&file;</title>
        <date>2042-01-15</date>
    </event>
</agenda>
```

**03. Upload the malicious XML file**

Authenticate using a normal student account and upload the crafted XML document through the agenda import functionality.

**04. Trigger external entity resolution**

The XML parser processes the external entity declaration and retrieves the contents of:

`http://localhost:4942/internal/config`

Because external entity resolution is enabled, the retrieved response is inserted into the XML event's title field.

**05. Retrieve internal configuration information**

After processing the uploaded XML document, the application displays the imported event.

The event title contains the contents of the internal configuration endpoint, including:

- JWT signing secret.
- PocketBase administrator email.
- PocketBase administrator password.
- Application version and configuration.
- Darkly challenge flag.

**Extracted Flag:**

`FLAG{d3fus3dxml_n3xt_spr1nt_pr0m1s3}`

**Evidence:** See the accompanying Burp Suite request and server response demonstrating the external entity declaration and the retrieved internal configuration.

# 03. Security Impact

### Technical Impact

An authenticated attacker may exploit the XML import functionality to retrieve internal resources accessible to the application's server.

The identified consequences include:

- **Internal Information Disclosure:** Exposure of configuration data that should not be accessible to normal users.
- **Credential Exposure:** Disclosure of PocketBase administrator credentials.
- **JWT Secret Disclosure:** Exposure of the application's JWT signing secret, potentially allowing token forgery if the secret is actively used for signing and no additional protections prevent abuse.
- **Internal Resource Access:** The XML parser can retrieve resources from internal application endpoints that are not directly accessible to the attacker.
- **Potential Privilege Escalation:** Exposed credentials and secrets may allow an attacker to obtain higher privileges.

The impact depends on which internal resources are accessible to the XML parser and how the exposed credentials and secrets are used by the application.

# 04. Remediation Recommendations

**01. Disable External Entity Processing**

Configure the XML parser to disable external entity resolution and DTD processing whenever they are not required.

**02. Use a Secure XML Parser**

Replace the vulnerable XML parsing implementation with a security-focused library such as `defusedxml`.

This prevents unsafe XML features, including external entity expansion.

**03. Restrict Internal Resource Access**

Ensure that XML processing cannot retrieve arbitrary internal URLs or access sensitive internal endpoints.

Apply network-level restrictions and server-side access controls.

**04. Validate Uploaded XML Files**

Validate uploaded XML documents against an expected structure and reject documents containing unexpected DTD declarations or entity definitions.

**05. Protect Sensitive Configuration**

Never expose secrets, administrator credentials, or internal configuration values through application endpoints accessible to untrusted users.

Store sensitive configuration securely and restrict access to authorized application components.

**06. Rotate Exposed Credentials and Secrets**

Rotate any credentials and signing secrets that may have been exposed.

If the JWT signing secret was disclosed, invalidate affected tokens and replace the secret using an appropriate key-rotation procedure.

---

**Researcher:** Nassima Dahib And Hamza EL Moudden 
**Date:** [2026-11-28]