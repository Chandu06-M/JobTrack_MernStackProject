
const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    company: {
        type: String,
        required: true,
        trim: true
    },
    role: {
        type: String,
        required: true,
        trim: true
    },
    package: {
        type: Number,
        default: 0
    },
    location: {
        type: String,
        default: "Not specified"
    },
    status: {
        type: String,
        enum: [
            "Applied",
            "Interview",
            "Selected",
            "Rejected"
        ],
        default: "Applied"
    },
    appliedDate: {
        type: Date,
        default: Date.now
    },
    notes: {
        type: String,
        default: ""
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("Job", jobSchema);
