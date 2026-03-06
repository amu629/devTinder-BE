const mongoose = require("mongoose");

const connectionRequestSchema = new mongoose.Schema(
  {
    fromUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // reference to the user collection
      required: true,
    },
    toUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    status: {
      type: String,
      required: true,
      enum: {
        values: ["ignored", "interested", "accept", "reject"],
        message: `{Value} is incorrect status type`
      },
    },
  },
  {
    timestamps: true,
  },
);

connectionRequestSchema.index({fromUserId: 1, toUserId: 1});

connectionRequestSchema.pre("save", function () {
  const connectionRequest = this;
  // Check if from userId is same as to userId
  if(connectionRequest.fromUserId.equals(connectionRequest.toUserId)) {
    throw new Error("You cannot send a friend request to yourself.");
  }

})

const ConnectionRequest = new mongoose.model("ConnectionRequest", connectionRequestSchema);

module.exports = ConnectionRequest;
