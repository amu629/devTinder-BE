const express = require("express");

const app = express(); // instance of express, creating web server using express

// order of route is very important

// app.get("/user", (req, res) => {
//     res.send({firstName: "Aman", lastName: "Pandey"})
// })

// app.post("/user", (req, res) => {
//     // saving in DB
//     res.send("saved in database")
// })

// app.use - matches all the HTTP mothod API call to /test
// app.use("/test", (req, res) => {
//     res.send("Hello from test route");
// })

// app.use("/welcome", (req, res) => {
//     res.send("Hello from wolcome route");
// })

// app.use("/", (req, res) => {
//     res.send("Hello from server");
// })

app.use("/user", (req, res, next) => {
    // route handler
    console.log("Handling the route 1")
    // res.send("1st response");
    next();
}, (req, res) => {
    // route handler
    console.log("Handling the route 2")
    res.send("2nd response");
})

// middleware
app.use("/admin", (req, res, next) => {
    const token = "xyz";
    const isAuthencated = token === "xyz";

    if(!isAuthencated) {
        res.status("401").send("Unauthorized request");
    } else {
        next();
    }
})

app.use("/admin/getAllUser", (req, res) => {
    res.send("User data sent");
})

app.use("/admin/deleteAUser", (req, res) => {
    res.send("User data deleted");
})


app.use("/", (req, res) => {
    try {
        // DB logic here
        throw new Error("Error");
    } catch (err) {
        res.status(500).send("Error");
    }
})


app.use("/", (err, req, res, next) => {
    if(err) {
        // log the error
        res.status(500).send("something went wrong")
    }
})

app.listen(3000, () => {
    console.log("Server successfully running on port 3000");
});