const express = require("express");
const router = express.Router();

const { pool } = require("../database");

router.post("/", async (req, res) => {
    try {
        const allowedFields = [
            "age",
            "height",
            "chest",
            "waist",
            "hip",
            "shoulder",
            "armLength"
        ];

        const measurements = {};

        for (const field of allowedFields) {
            const value = req.body[field];

            if (value === undefined || value === null || value === "") {
                measurements[field] = null;
                continue;
            }

            const number = Number(value);

            if (!Number.isFinite(number) || number <= 0) {
                return res.status(400).json({
                    success: false,
                    message: `${field} must be a positive number.`
                });
            }

            measurements[field] = number;
        }

        if (
            measurements.age !== null &&
            !Number.isInteger(measurements.age)
        ) {
            return res.status(400).json({
                success: false,
                message: "Age must be a whole number."
            });
        }

        const sql = `
            INSERT INTO customer_measurements
            (age, height_cm, chest_cm, waist_cm, hip_cm, shoulder_cm, arm_length_cm)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `;

        const values = [
            measurements.age,
            measurements.height,
            measurements.chest,
            measurements.waist,
            measurements.hip,
            measurements.shoulder,
            measurements.armLength
        ];

        const [result] = await pool.execute(sql, values);

        res.status(201).json({
            success: true,
            message: "Customer measurements saved successfully!",
            customerId: result.insertId,
            measurements
        });

    } catch (error) {
        console.error("Measurement Save Error:", error.message);

        res.status(500).json({
            success: false,
            message: "Failed to save customer measurements."
        });
    }
});

module.exports = router;