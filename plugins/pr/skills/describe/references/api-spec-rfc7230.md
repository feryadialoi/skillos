# API spec in RFC 7230 form

Every endpoint the change adds or changes, as an HTTP/1.1 message: request line, headers, a blank line, the body. Then every response it can return, each with its status line and body.

- Mark each one `New` or `Changed`. For a changed one, show only what differs when that is clearer.
- Status codes and body shapes come from the code, error responses included. Never from memory of the plan.
- `{curly}` placeholders for path parameters and tokens, example values for bodies.
- No real tokens, cookies or passwords.
- When no endpoint changed, the section says `No API changes`.

````markdown
### New: `POST /api/face-recognition`

Request

```http
POST /api/face-recognition HTTP/1.1
Host: localhost:8900
Content-Type: multipart/form-data; boundary=----form
Cookie: better-auth.session_token={token}

------form
Content-Disposition: form-data; name="file"; filename="probe.jpg"
Content-Type: image/jpeg

{binary}
------form--
```

Response 201

```http
HTTP/1.1 201 Created
Content-Type: application/json

{
  "id": "clx123",
  "outcome": "pending",
  "resultList": []
}
```

Response 400

```http
HTTP/1.1 400 Bad Request
Content-Type: application/json

{ "error": "File gambar tidak dapat dibaca" }
```
````

Status codes worth showing when the code has them: 409 when a request races another (a read racing a finish), 202 when the work is accepted and still running, 413 past a size limit, 403 when the role lacks the permission.
