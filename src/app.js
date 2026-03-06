const express = require("express");
const connectDB = require("./config/database");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const app = express();

// middle ware given by express to convert the data from client in the form of JSON object (readable stream)
// back to JS object for our use.
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use(express.json());
app.use(cookieParser());

const authRouter = require("./routes/auth");
const profileRouter = require("./routes/profile");
const requestRouter = require("./routes/requests");
const userRouter = require("./routes/user");


app.use("/", authRouter);
app.use("/", profileRouter);
app.use("/", requestRouter);
app.use("/", userRouter);


// app.get("/feed", async (req, res) => {
//     try {
//         const allUser = await User.find({});
//         res.send(allUser);
//     } catch (err) {
//         res.send("Something not found");
//     }
// })

connectDB().then(() => {
    console.log("DB connection established");
    app.listen(7777, () => {
        console.log("Server is listening to post 7777")
    })
}).catch((err) => {
    console.log("DB connection failed", err);
});

