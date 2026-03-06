const express = require("express");
const {userAuth} = require("../middleware/auth");
const ConnectionRequest = require("../models/connectionRequest");
const User = require("../models/user");

const requestRouter = express.Router();

requestRouter.post("/request/send/:status/:toUserId", userAuth, async(req, res) => {
    try {
        const fromUserId = req.user._id;
        const toUserId = req.params.toUserId;
        const status = req.params.status;

        console.log(status)

        const allowedStatus = ["ignored", "interested"];

        if(!allowedStatus.includes(status)) {
            throw new Error("Invalid status type");
        }

        // if one user sends request to himself
        // if(toUserId === fromUserId) {
        //     throw new Error("You cannot send a friend request to yourself.");
        // }

        // toUser doesn't exist
        const toUser = await User.findById(toUserId);
        console.log(toUser)
        if(!toUser) {
            throw new Error("User doesn't exist");
        }

        // If there is an existing Connection Request
        const existingConnectionRequest = await ConnectionRequest.findOne({
            $or: [
                {fromUserId, toUserId},
                {fromUserId: toUserId, toUserId: fromUserId}
            ]
        })

        if(existingConnectionRequest) {
            throw new Error("Connection request already exists");
        }

        const connectionRequest = new ConnectionRequest({
            fromUserId,
            toUserId,
            status
        })

        await connectionRequest.save();

        res.status(200).json({message: req.user.firstName + " " + status + " " + toUser.firstName});

    } catch(err) {
        res.status(400).send(err.message);
    }
})

requestRouter.post("/request/review/:status/:requestId", userAuth, async (req, res) => {
    try {
        const loggedInUser = req.user;
        const {status, requestId} = req.params; 

        // status should be valid ==> accepted or rejected
        const allowedStatus = ["accept", "reject"];
        if(!allowedStatus.includes(status)) {
            return res.status(400).json({message: "Status not allowed"})
        }

        const connectionRequest = await ConnectionRequest.findOne({
            _id: requestId,
            toUserId: loggedInUser._id,
            status: "interested"
        });

        console.log(requestId, loggedInUser._id);

        if(!connectionRequest) {
            return res.status(404).json({message: "Connection request not found"});
        }

        connectionRequest.status = status;

        await connectionRequest.save();

        res.status(200).json({message: `Request accepted`})

    } catch (err) {
        res.status(400).send("Some error occured")
    }
})

module.exports = requestRouter;