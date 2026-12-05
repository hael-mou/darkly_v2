# Path Traversal - Unauthorized Access to the Projects Download Endpoint

<blockquote>
<pre style="white-space: pre-wrap;">
<strong>Vulnerability Type :</strong> Path Traversal
<strong>OWASP              :</strong> A01_2025 - Broken Access Control
<strong>Affected Asset     :</strong> Projects File Download
<strong>Attack Vector      :</strong> Authenticated User
</pre>
</blockquote>

# 01. Vulnerability Description

A path traversal vulnerability was identified in the application's projects file download functionality.

The application exposes a download endpoint at `/projects/download`, which accepts a filename through the `file` query parameter.

The server does not properly validate the requested file path, allowing directory traversal sequences such as `../` to reference files outside the intended projects directory.

By manipulating the download request, an authenticated user can access sensitive files stored elsewhere on the server's filesystem, including private notes containing the challenge flag.

# 02. Manipulation Scenarios

**<u># Step 01:</u>** Access the `/backup` endpoint and inspect the HTTP response headers.

Although the endpoint returns HTTP `403 Forbidden`, the response exposes interesting internal information through the `x-backup-exclude` header, which reveals the following file path:

`data/private_notes.txt`

This information provides a useful clue about the location of a potentially sensitive file on the server.

![Screenshot 01](Resources/screen1.png)

---

**<u># Step 02:</u>** Access the projects download endpoint and observe how the application handles file requests.

The endpoint accepts a filename through the `file` query parameter. Start by requesting `/test.txt` and observe that the server returns a `forbidden` response.

![Screenshot 02](Resources/screen2.png)

---

**<u># Step 03:</u>** Manipulate the `file` parameter by introducing directory traversal sequences such as `../`.

Test different file paths and observe how the application responds. Some requests return `forbidden`, while others return `not found`.

For example, requesting `../test.txt` returns a `not found` response, helping investigate how the server handles manipulated paths.

![Screenshot 03](Resources/screen3.png)

---

**<u># Step 04:</u>** Based on the information discovered through the `/backup` response headers, attempt to retrieve the private notes file using the traversal path `../private_notes.txt`.

The server successfully processes the modified request and returns the contents of the private file, including internal notes and the challenge flag.

This confirms that the download functionality allows access to files outside its intended directory.

![Screenshot 04](Resources/screen4.png)

# 03. Security Impact

An authenticated attacker may exploit this vulnerability to read files outside the intended projects directory.

Depending on the server's filesystem permissions, this could expose sensitive information such as private files, application source code, configuration files, credentials, and internal application data.

# 04. Remediation Recommendations

- **Validate File Paths:** Properly validate filenames received through user-controlled parameters.

- **Restrict Directory Access:** Resolve requested paths and ensure they remain within the authorized projects directory.

- **Use Allowlisted Filenames:** Avoid accepting arbitrary filesystem paths. Use server-controlled file identifiers or an allowlist of permitted files.

- **Reject Traversal Sequences:** Prevent directory traversal attempts, including encoded traversal sequences and absolute paths.

- **Apply Least Privilege:** Restrict the application's filesystem permissions to only the directories and files required for its operation.

---

**Researcher:** Hamza EL Moudden & Nassima Dahib <br/>
**Date:** [2026-12-02]