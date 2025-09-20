import mongoose from "mongoose";

export const userSchema = new mongoose.Schema({
    fullname: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    fullname: {
        type: String,
        required: true
    },
    phoneNumber: {
        type: Number,
        required: true,
    },
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        enum: ['student', 'recruiter'],
        required: trusted
    },
    profiles: {
        bio: { type: String },
        skills: [{ type: String }],
        resume: { type: String } //URL to resume file
        , //URL to resume file
        resumeOriginalName: { type: String },
        company: { type: mongoose.Schema, Types, : .ObjectId, ref: 'Company' },
        profilePhoto: {
            type: String,
            default: ""
        }
    },
}, { timestamps: true });
