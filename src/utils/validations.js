const validator = require("validator");

const signUpValidation = (req) => {
    const {firstName, lastName, emailId, password} = req.body;

    if(!firstName) {
        throw new Error("First name is required");
    }
    if(!validator.isEmail(emailId)) {
        throw new Error("Email id is not valid");
    }
    if(!validator.isStrongPassword(password)) {
        throw new Error("Invalid password, enter strong password");
    }

}

const validateProfileData = (req) => {
    const allowedFieldsEdits = ["firstName", "lastName", "emailId", "gender", "age", "skills", "photoUrl"];

    const isEditAllowed = Object.keys(req.body).every((field) => allowedFieldsEdits.includes(field));

    return isEditAllowed;
}

module.exports = {
    signUpValidation,
    validateProfileData
}