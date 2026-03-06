Step 1: How JWT Signature Is Created

When you create token:

jwt.sign({ _id: "user1" }, "mySecret")

JWT looks like:

header.payload.signature

Example structure:

xxxxx.yyyyy.zzzzz

Where:

xxxxx → encoded header

yyyyy → encoded payload

zzzzz → signature

🧮 Step 2: How Signature Is Calculated

Signature is created using:

HMACSHA256(
   base64(header) + "." + base64(payload),
   SECRET_KEY
)

Important:

👉 Signature depends on:

Header

Payload

Secret key

🚨 Step 3: What happens if someone changes payload?

Original payload:

{ "_id": "user1" }

Attacker changes to:

{ "_id": "adminUser" }

Now the payload changed.

BUT the signature part is still the old one.

So now:

newHeader.newPayload.oldSignature
🛡️ Step 4: What jwt.verify() does

When you call:

jwt.verify(token, SECRET_KEY)

Server does:

Takes header + payload from token

Recalculates signature using SECRET_KEY

Compares recalculated signature with token’s signature

If they don’t match:

JsonWebTokenError: invalid signature
💥 Why "invalid signature"?

Because:

Payload changed

Signature was created using old payload

Recalculated signature ≠ existing signature

So verification fails.

🧠 Very Important Concept

Attacker can:

✅ Read payload (JWT is not encrypted)

BUT cannot:

❌ Create a valid new signature
Because they don’t know your SECRET_KEY.