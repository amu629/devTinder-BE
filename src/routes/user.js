const express = require("express");
const userRouter = express.Router();
const {userAuth} = require("../middleware/auth");
const ConnectionRequest = require("../models/connectionRequest");
const User = require("../models/user");

// get all pending connection request for the loggedin user
userRouter.get("/user/requests", userAuth, async (req, res) => {
    try {
        const loggedInUser = req.user;
        const connectionRequest = await ConnectionRequest.find({
            toUserId: loggedInUser._id,
            status: "interested"
        // }).populate("fromUserId", ["firstName", "lastName"])
        }).populate("fromUserId", "firstName lastName gender age emailId photoUrl")

        res.json({data: connectionRequest});
    } catch (err) {
        res.status(400).send(err.message);
    }
});

userRouter.get("/user/connections", userAuth, async (req, res) => {
    try {
        const loggedInUser = req.user;
        
        const connectionRequest = await ConnectionRequest.find({
            $or: [
                {toUserId: loggedInUser._id, status: "accept"},
                {fromUserId: loggedInUser._id, status: "accept"}
            ]
        }).populate("fromUserId", ["firstName", "lastName", "age", "gender", "photoUrl", "emailId"]).populate("toUserId", ["firstName", "lastName", "age", "gender", "photoUrl", "emailId"]);

        console.log(connectionRequest);

        const data = connectionRequest.map((row) => {
            if(row.fromUserId._id.toString() === loggedInUser._id.toString()) {
                return row.toUserId;
            }
            return row.fromUserId;
        })
        
        res.send(data);

    } catch (err) {
        res.status(400).json({error: err});
    }
})

userRouter.get("/feed", userAuth, async (req, res) => {
    try {

        /**
         * User should not see cards of all other users except:
         * 0. his own card
         * 1. his connections
         * 2. ignored people
         * 3. already sent the connection request
         */

        let page = req.query.page || 1;
        let limit = req.query.limit || 10;

        limit = limit > 50 ? 50 : limit;

        let skip = (page-1) * limit;

        const loggedInUser = req.user;

        // find all connection request (sent + received)
        const connectionRequest = await ConnectionRequest.find({
            $or: [
                {
                    fromUserId: loggedInUser._id,
                },
                {
                    toUserId: loggedInUser._id
                }
            ]
        }).select("fromUserId toUserId");

        const hideUserFromFeed = new Set();
        connectionRequest.forEach((req) => {
            hideUserFromFeed.add(req.fromUserId.toString());
            hideUserFromFeed.add(req.toUserId.toString());
        })
        
        const user = await User.find({
            $and: [
                {_id: {$nin: Array.from(hideUserFromFeed)}},
                {_id: {$ne: loggedInUser._id}}
            ]
        }).select("firstName lastName age gender emailId photoUrl").skip(skip).limit(limit);

        res.send(user)
    } catch (err) {
        res.status(400).json({error: err});
    }
 });

module.exports = userRouter;