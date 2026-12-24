import mongoose from "mongoose";

const roomSchema = new mongoose.Schema({
    roomNumber: { type: String, required: true, unique: true },
    roomType: { type: String, enum: ["single", "double", "deluxe"], required: true },
    pricePerNight: { type: Number, required: true },
    capacity: { type: Number, required: true },
    amenities: [String],
    status: { type: String, enum: ["available", "maintenance"], default: "available" },
    createdAt: { type: Date, default: Date.now }
});

const Room = mongoose.model("Room", roomSchema);

export default Room;