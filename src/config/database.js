const mongoose = require("mongoose");

const connectDB = async () => {
    await mongoose.connect(
        "mongodb+srv://pandeyaman0701:OpxNJiU2w7dZEJN3@learningmongo.yxtf6zt.mongodb.net/devTinder"
    )
}

module.exports = connectDB;