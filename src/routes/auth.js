const express = require("express");
const bcrypt = require("bcrypt");
const {signUpValidation} = require("../utils/validations");
const User = require("../models/user");

const authRouter = express.Router();

authRouter.post("/signup", async (req, res) => {
    const {firstName, lastName, emailId, password} = req.body;

    try {
        // validate the user
        signUpValidation(req);

        // encrypt the password
        const encryptedPassword = await bcrypt.hash(password, 10);

        // create new instance of the user model
        const user = new User({
            firstName,
            lastName,
            emailId,
            password: encryptedPassword
        });

    
        const savedUser = await user.save();

        const token = await savedUser.getJWT();

            // Add the token to cookie and send the response back to user
        res.cookie("token", token);

        res.status(200).json({message: "User added successfully", data: savedUser});
    } catch (err) {
        if (err.code === 11000) {
            return res.status(400).json({
                success: false,
                message: "Email already registered"
            });
        }
        res.status(400).send(err.message);
    }

})

authRouter.post("/login", async (req, res) => {
    const {emailId, password} = req.body;
    
    try {
        const user = await User.findOne({emailId}).exec();
        console.log(user)
        if(!user) {
            throw new Error("Invalid credentails");
        }

        // const isPasswordMatch = await bcrypt.compare(password, user.password);
        const  isPasswordMatch = await user.validatePassowrd(password);
        if(!isPasswordMatch) {
            throw new Error("Invalid credentials");
        } else {
             // Create JWT token
            // const token = await jwt.sign({_id: user._id}, "DEV@Tinder$790", {expiresIn: "1d"})
            const token = await user.getJWT();

            // Add the token to cookie and send the response back to user
            res.cookie("token", token);

            res.status(200).json({message: "Signed Up successfully", result: user});
        }
    } catch (err) {
        res.status(400).json({error: err.message});
    }
    
})

authRouter.post("/logout", (req, res) => {
    res.cookie("token", null, {expires: new Date(Date.now())});
    res.send("Logout successfull");
});



module.exports = authRouter;