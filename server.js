require("dotenv").config({ override: true });

const express = require("express");
const cors = require("cors");
const path = require("path");
const db = require("./db");

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(cors());
app.use(express.json());

// Serve the verification page files (HTML, CSS, JS)
app.use(express.static(__dirname));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "verification.html"));
});

// Check that MySQL is reachable
app.get("/api/test-db", async (req, res) => {
    try {
        const [rows] = await db.query("SELECT 1 AS result");

        res.json({
            message: "MySQL connected successfully!",
            result: rows[0].result
        });
    } catch (error) {
        console.error("Database error:", error.message);
        res.status(500).json({
            message: "Database connection failed."
        });
    }
});

// Get one student and their registered PC (if any)
app.get("/api/students/:studentId", async (req, res) => {
    try {
        const studentId = req.params.studentId.trim();

        const [rows] = await db.execute(
            `SELECT
                s.student_id AS studentId,
                s.full_name AS name,
                s.department AS department,
                p.brand AS pcBrand,
                p.model AS pcModel,
                p.serial_number AS serialNumber
             FROM students s
             LEFT JOIN pcs p ON s.student_id = p.student_id
             WHERE s.student_id = ?`,
            [studentId]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                message: "Student Not Found"
            });
        }

        const student = rows[0];

        // Student exists, but the LEFT JOIN found no PC row
        if (!student.serialNumber) {
            return res.json({
                ...student,
                message: "No PC Registered"
            });
        }

        res.json(student);
    } catch (error) {
        console.error("Student lookup error:", error.message);
        res.status(500).json({
            message: "Could not retrieve student information."
        });
    }
});

// Compare the physical serial number with the registered one
app.post("/api/verify", async (req, res) => {
    const { studentId, serialNumber } = req.body;

    if (
        typeof studentId !== "string" ||
        !studentId.trim() ||
        typeof serialNumber !== "string" ||
        !serialNumber.trim()
    ) {
        return res.status(400).json({
            message: "Student ID and PC serial number are required."
        });
    }

    try {
        const [rows] = await db.execute(
            `SELECT
                s.student_id AS studentId,
                p.serial_number AS registeredSerial
             FROM students s
             LEFT JOIN pcs p ON s.student_id = p.student_id
             WHERE s.student_id = ?`,
            [studentId.trim()]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                message: "Student Not Found"
            });
        }

        if (!rows[0].registeredSerial) {
            return res.status(404).json({
                message: "No PC Registered"
            });
        }

        const matches =
            rows[0].registeredSerial.trim().toUpperCase() ===
            serialNumber.trim().toUpperCase();

        res.json({
            status: matches ? "MATCH" : "MISMATCH",
            message: matches
                ? "MATCH — Registered PC Verified"
                : "MISMATCH — Serial Number Does Not Match"
        });
    } catch (error) {
        console.error("Verification error:", error.message);
        res.status(500).json({
            message: "Could not verify the PC."
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
