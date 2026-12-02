
const express = require("express");

const router = express.Router();

router.post("/", (req, res) => {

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

    // Check and process customer measurements
    for (const field of allowedFields) {

        const value = req.body[field];

        // Allow missing measurements
        if (value === undefined || value === null || value === "") {
            measurements[field] = null;
            continue;
        }

        const number = Number(value);

        // Validate numeric values
        if (!Number.isFinite(number) || number <= 0) {
            return res.status(400).json({
                success: false,
                message: `${field} must be a positive number.`
            });
        }

        measurements[field] = number;
    }

    // Age must be a whole number
    if (
        measurements.age !== null &&
        !Number.isInteger(measurements.age)
    ) {
        return res.status(400).json({
            success: false,
            message: "Age must be a whole number."
        });
    }

    res.status(200).json({
        success: true,
        message: "Customer measurements received successfully!",
        measurements: measurements
    });

});

module.exports = router;
