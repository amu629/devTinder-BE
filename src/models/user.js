const mongoose = require("mongoose");
const validator = require("validator");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      minLength: 4,
      maxLength: 50,
    },
    lastName: {
      type: String,
      minLength: 4,
      maxLength: 50,
    },
    emailId: {
      type: String,
      required: true,
      unique: true,
      validate(value) {
        if (!validator.isEmail(value)) {
          throw new Error("Invalid Email id");
        }
      },
    },
    password: {
      type: String,
      required: true,
      validate(value) {
        if (!validator.isStrongPassword(value)) {
          throw new Error("Not a strong pasword");
        }
      },
    },
    gender: {
      type: String,
      // custom validation => only runs when POST (by default), while updating we need to pass option runVlidators (documentation)
      validate(value) {
        if (!["male", "female", "others"].includes(value)) {
          throw new Error("Gender data not valid");
        }
      },
    },
    age: {
      type: Number,
    },
    skills: {
      type: [Array],
    },
    photoUrl: {
      type: String,
      default: "https://geographyandyou.com/images/user-profile.png",
      validate(value) {
        if (!validator.isURL(value)) {
          throw new Error("Invalid Photo URL: " + value);
        }
      },
    },
  },
  {
    timestamps: true,
  },
);

// never use arrow function
userSchema.methods.getJWT = async function () {
  const user = this;

  const token = jwt.sign({ _id: user._id }, "DEV@Tinder$790", {
    expiresIn: "1d",
  });

  return token;
};

userSchema.methods.validatePassowrd = async function (passwordByUser) {
  const user = this;

  const isPasswordValid = await bcrypt.compare(passwordByUser, user.password);

  return isPasswordValid;
};

const User = mongoose.model("User", userSchema);

module.exports = User;
