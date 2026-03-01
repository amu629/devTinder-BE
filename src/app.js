const express = require("express");

const app = express(); // instance of express, creating web server using express

app.use("/test", (req, res) => {
    res.send("Hello from test route");
})

app.use("/welcome", (req, res) => {
    res.send("Hello from wolcome route");
})

app.use("/", (req, res) => {
    res.send("Hello from server");
})

app.listen(3000, () => {
    console.log("Server successfully running on port 3000");
});