import express from "express";
import mongoose from "mongoose";
import Customer from "../models/Customer.js";

const router = express.Router();

router.post("/", async (req, res) => {
    try {
        const { customerName, email, phone, address, idProofType } = req.body;
        const newCustomer = await Customer.create({ customerName, email, phone, address, idProofType });
        res.status(201).json({ message: "customer registered successfully", customer: newCustomer });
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
        const customers = await Customer.find();
        res.status(200).json({ message: "data recieved", customers });
    } catch (err) {
        console.log("error", err.message);
        res.status(500).json({ message: "Internal server error" });
    }
});

router.get("/:id", async (req, res) => {
    try {
        const id = req.params.id;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "invalid customer id" });
        }
        const customer = await Customer.findById(id);
        if (!customer) {
            return res.status(404).json({ message: "customer not found" });
        }
        res.status(200).json({ message: "data recieved", customer });
    } catch (err) {
        console.log("error", err.message);
        res.status(500).json({ message: "Internal server error" });
    }
});

router.put("/:id", async (req, res) => {
    try {
        const id = req.params.id;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "invalid customer id" });
        }
        const { customerName, email, phone, address, idProofType } = req.body;
        const updatedCustomer = await Customer.findByIdAndUpdate(
            id,
            { customerName, email, phone, address, idProofType },
            { new: true, runValidators: true }
        );
        if (!updatedCustomer) {
            return res.status(404).json({ message: "customer not found" });
        }
        res.status(200).json({ message: "customer updated successfully", customer: updatedCustomer });
    } catch (err) {
        console.log("error", err.message);
        if (err.name === "ValidationError") {
            return res.status(400).json({ message: err.message });
        }
        res.status(500).json({ message: "Internal server error" });
    }
});

router.delete("/:id", async (req, res) => {
    try {
        const id = req.params.id;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "invalid customer id" });
        }
        const deletedCustomer = await Customer.findByIdAndDelete(id);
        if (!deletedCustomer) {
            return res.status(404).json({ message: "customer not found" });
        }
        res.status(200).json({ message: "customer deleted successfully" });
    } catch (err) {
        console.log("error", err.message);
        res.status(500).json({ message: "Internal server error" });
    }
});

export default router;