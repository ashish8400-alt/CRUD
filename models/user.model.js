import mongoose from "mongoose";



const userSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    password: {
        type: String,
        required: true
    },
    refreshTokenHash: {
    type: String,
    default: null
},
resetPasswordToken: {
    type: String,
    default: null
},

resetPasswordExpiry: {
    type: Date,
    default: null
},
role: {
    type: String,
    enum: ["USER", "ADMIN"],
    default: "USER"
}
}, {
    timestamps: true
});



const User = mongoose.model("User", userSchema);

export default User;