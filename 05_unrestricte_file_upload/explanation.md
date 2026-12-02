
# Unrestricted File Upload - Upload and Access Arbitrary File Types

<blockquote>
<pre style="white-space: pre-wrap;">
<strong>Vulnerability Type :</strong> Unrestricted File Upload
<strong>OWASP              :</strong> A04_2025 - Cryptographic Failures
<strong>Affected Asset     :</strong> User Profile Image Upload
<strong>Attack Vector      :</strong> Authenticated User
</pre>
</blockquote>

# 01. Vulnerability Description

An unrestricted file upload vulnerability was identified in the user profile settings.

The application allows users to upload a profile image but does not properly restrict the types of files that can be uploaded.

As a result, users can upload files other than images. Additionally, uploaded files can be accessed directly through a public URL using their UID and filename.

This may allow unauthorized access to uploaded files and could expose the application to further security risks, depending on how uploaded files are stored and served.

# 02. Manipulation Scenarios

**<u># Step 01:</u>** Navigate to the profile settings and locate the profile image upload functionality.

![Screenshot 01](Resources/Screen1.png)

---

**<u># Step 02:</u>** Upload a file that is not an image and observe that the application accepts it without proper file type validation.

![Screenshot 02](Resources/Screen2.png)

---

**<u># Step 03:</u>** Access the uploaded file directly using the following URL pattern:

`http://localhost:4942/static/uploads/{UID}_{FILE_NAME}`

Observe that the uploaded file is accessible through its direct URL.

![Screenshot 03](Resources/Screen3.png)

# 03. Security Impact
An attacker with an authenticated account may upload unauthorized file types and make them accessible through direct URLs.

- Upload of unauthorized file types.
- Public access to uploaded files.
- Potential storage of malicious files on the server.
- Potential abuse of server storage resources.
- Possible execution of uploaded files if the server is configured to execute them.

# 04. Remediation Recommendations
- **Allow Only Image Files:** Accept only the required image formats, such as PNG and JPEG.

- **Check File Types:** Verify the actual file content instead of trusting the file extension.

- **Limit File Size:** Set a maximum upload size to prevent excessive storage usage.

- **Rename Uploaded Files:** Generate random filenames instead of using user-provided filenames.

- **Restrict File Access:** Make sure uploaded files are accessible only to authorized users when they contain private information.

- **Disable File Execution:** Store uploaded files in a location where the server cannot execute them.

- **Validate Files on the Server:** Perform all file checks on the server instead of relying only on frontend validation.

---
**Researcher:** Hamza EL Moudden & Nassima Dahib <br/> 
**Date:** [2026-12-02]