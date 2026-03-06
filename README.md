- When we send data from backend to frontend (JS object) we don't manually convert the data to JSON object because Express does it automatically for us, but we have to convert the incoming JSON object to JS object using a middleware (espress.json()) as data comes in the form of raw data stream.

- When we send/receive data to backend from frontend  'React' using axios we dont manually convert the data to JSON object because axios handles this automatically. If we use fetch we have to convert it manually

- to read cookie we need to use another parser/ middleware cookie-parser

- When nothing is sent back from server for any of the route, the request will go on loop and eventually timeout

- http://localhost:3000/user/:id/:name
    - req.params
- http://localhost:3000/user?id=1243&name=Aman
    - req.query


- MongoDB id's are generated automatically, (let mongodb handle this, don't mesh up)
- __v: version of the field, maintained automatically