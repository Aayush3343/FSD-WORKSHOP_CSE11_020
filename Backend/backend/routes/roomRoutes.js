import express from "express";
import mongoose from "mongoose";
import Room from "../models/Room.js";

const router = express.Router();

router.post("/", async (req, res) => {
    try {
        const { roomNumber, roomType, pricePerNight, capacity, amenities, status } = req.body;
        const existingRoom = await Room.findOne({ roomNumber });
        if (existingRoom) {
            return res.status(400).json({ message: "room number already exists" });
        }
        const newRoom = await Room.create({ roomNumber, roomType, pricePerNight, capacity, amenities, status });
        res.status(201).json({ message: "room added successfully", room: newRoom });
    } catch (err) {
        console.log("error", err.message);
        if (err.name === "ValidationError") {
            return res.status(400).json({ message: err.message });
        }
        res.status(500).json({ message: "Internal server error" });
    }
});

router.get("/", async (req, res) => {
    try {
        const rooms = await Room.find();
        res.status(200).json({ message: "data recieved", rooms });
    } catch (err) {
        console.log("error", err.message);
        res.status(500).json({ message: "Internal server error" });
    }
});

router.get("/:id", async (req, res) => {
    try {
        const id = req.params.id;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "invalid room id" });
        }
        const room = await Room.findById(id);
        if (!room) {
            return res.status(404).json({ message: "room not found" });
        }
        res.status(200).json({ message: "data recieved", room });
    } catch (err) {
        console.log("error", err.message);
        res.status(500).json({ message: "Internal server error" });
    }
});

export default router;