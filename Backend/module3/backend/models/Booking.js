import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
    customerId: { type: mongoose.Schema.Types.ObjectId, ref: "Customer", required: true },
    roomId: { type: mongoose.Schema.Types.ObjectId, ref: "Room", required: true },
    checkInDate: { type: Date, required: true },
    checkOutDate: { type: Date, required: true },
    numberOfGuests: { type: Number, required: true, min: 1 },
    totalAmount: { type: Number, required: true },
    bookingStatus: { type: String, enum: ["confirmed", "cancelled"], default: "confirmed" },
    bookingDate: { type: Date, default: Date.now }
});

const Booking = mongoose.model("Booking", bookingSchema);

export default Booking;