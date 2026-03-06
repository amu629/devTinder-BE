const express = require("express");
const {userAuth} = require("../middleware/auth");
const {validateProfileData} = require("../utils/validations");
const bcrypt = require("bcrypt");
const validator = require("validator");


const profileRouter = express.Router();

profileRouter.get("/profile/view", userAuth, async (req, res) => {
    try {
        const user = req.user;
        res.json({result: user});
    } catch (err) {
        res.status(400).json({error: err.message});
    } 
})

profileRouter.patch("/profile/edit", userAuth, async (req, res) => {
    try {
        if(!validateProfileData(req)) {
            throw new Error("Invalid edit data");
        }
        console.log(req.user)
        const loggedInUser = req.user;

        Object.keys(req.body).every((key) => (loggedInUser[key] = req.body[key]));

        const data = await loggedInUser.save();

        res.json({data});

    } catch (err) {
        res.status(400).send(err);
    }
})

profileRouter.patch("/profile/password", userAuth, async (req, res) => {
    try {
        const {oldPassowrd, newPassword, confirmPassword} = req.body;

        const loggedInUser = req.user;

        const isOldPasswordMatch = await loggedInUser.validatePassowrd(oldPassowrd);

        if(!isOldPasswordMatch) {
            throw new Error("Incorrect password");
        }

        if(newPassword !== confirmPassword) {
            throw new Error("New passwords didn't match");
        }

        const isPasswordStrong = validator.isStrongPassword(newPassword);
        if(!isPasswordStrong) {
            throw new Error("Please enter a strong password");
        }

        let encryptedPassowrd = await bcrypt.hash(newPassword, 10);

        loggedInUser.password = encryptedPassowrd;

        await loggedInUser.save();
        
        res.status(200).json({message: "Password changed successfully"});
    } catch (err) {
        res.status(400).send(err.message);
    }
})

module.exports = profileRouter;