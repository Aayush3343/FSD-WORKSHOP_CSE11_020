import express from "express";
import mongoose from "mongoose";
import Booking from "../models/Booking.js";
import Customer from "../models/Customer.js";
import Room from "../models/Room.js";

const router = express.Router();

router.post("/", async (req, res) => {
    try {
        const { customerId, roomId, checkInDate, checkOutDate, numberOfGuests } = req.body;

        if (!mongoose.Types.ObjectId.isValid(customerId)) {
            return res.status(400).json({ message: "invalid customer id" });
        }
        if (!mongoose.Types.ObjectId.isValid(roomId)) {
            return res.status(400).json({ message: "invalid room id" });
        }

        const customer = await Customer.findById(customerId);
        if (!customer) {
            return res.status(404).json({ message: "customer not found" });
        }
        const room = await Room.findById(roomId);
        if (!room) {
            return res.status(404).json({ message: "room not found" });
        }
        if (room.status !== "available") {
            return res.status(400).json({ message: "room is under maintenance" });
        }

        const checkIn = new Date(checkInDate);
        const checkOut = new Date(checkOutDate);
        if (isNaN(checkIn) || isNaN(checkOut)) {
            return res.status(400).json({ message: "invalid check in or check out date" });
        }
        if (checkOut <= checkIn) {
            return res.status(400).json({ message: "check out date must be after check in date" });
        }
        if (numberOfGuests > room.capacity) {
            return res.status(400).json({ message: "number of guests exceeds room capacity" });
        }

        const overlappingBooking = await Booking.findOne({
            roomId,
            bookingStatus: "confirmed",
            checkInDate: { $lt: checkOut },
            checkOutDate: { $gt: checkIn }
        });
        if (overlappingBooking) {
            return res.status(400).json({ message: "room is already booked for these dates" });
        }

        const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
        const totalAmount = nights * room.pricePerNight;

        const newBooking = await Booking.create({
            customerId,
            roomId,
            checkInDate: checkIn,
            checkOutDate: checkOut,
            numberOfGuests,
            totalAmount
        });
        res.status(201).json({ message: "booking created successfully", booking: newBooking });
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
        const bookings = await Booking.find().populate("customerId").populate("roomId");
        res.status(200).json({ message: "data recieved", bookings });
    } catch (err) {
        console.log("error", err.message);
        res.status(500).json({ message: "Internal server error" });
    }
});

router.get("/customer/:customerId", async (req, res) => {
    try {
        const customerId = req.params.customerId;
        if (!mongoose.Types.ObjectId.isValid(customerId)) {
            return res.status(400).json({ message: "invalid customer id" });
        }
        const customer = await Customer.findById(customerId);
        if (!customer) {
            return res.status(404).json({ message: "customer not found" });
        }
        const bookings = await Booking.find({ customerId }).populate("roomId");
        res.status(200).json({ message: "data recieved", bookings });
    } catch (err) {
        console.log("error", err.message);
        res.status(500).json({ message: "Internal server error" });
    }
});

router.get("/:id", async (req, res) => {
    try {
        const id = req.params.id;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "invalid booking id" });
        }
        const booking = await Booking.findById(id).populate("customerId").populate("roomId");
        if (!booking) {
            return res.status(404).json({ message: "booking not found" });
        }
        res.status(200).json({ message: "data recieved", booking });
    } catch (err) {
        console.log("error", err.message);
        res.status(500).json({ message: "Internal server error" });
    }
});

router.put("/:id/cancel", async (req, res) => {
    try {
        const id = req.params.id;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "invalid booking id" });
        }
        const booking = await Booking.findById(id);
        if (!booking) {
            return res.status(404).json({ message: "booking not found" });
        }
        if (booking.bookingStatus === "cancelled") {
            return res.status(400).json({ message: "booking is already cancelled" });
        }
        booking.bookingStatus = "cancelled";
        await booking.save();
        res.status(200).json({ message: "booking cancelled successfully", booking });
    } catch (err) {
        console.log("error", err.message);
        res.status(500).json({ message: "Internal server error" });
    }
});

export default router;