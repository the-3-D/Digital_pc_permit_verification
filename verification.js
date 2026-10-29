const API_URL = "http://localhost:3000/api";

const studentIdInput = document.getElementById("studentId");
const physicalSerialInput = document.getElementById("physicalSerial");
const findStudentBtn = document.getElementById("findStudentBtn");
const verifyBtn = document.getElementById("verifyBtn");
const resultBox = document.getElementById("result");

const studentName = document.getElementById("studentName");
const studentDepartment = document.getElementById("studentDepartment");
const pcBrand = document.getElementById("pcBrand");
const pcModel = document.getElementById("pcModel");
const pcSerial = document.getElementById("pcSerial");

// Remember the student that was last found
let currentStudent = null;

function setResult(text, className) {
    resultBox.textContent = text;
    resultBox.className = className || "";
}

function clearStudentDisplay() {
    studentName.textContent = "—";
    studentDepartment.textContent = "—";
    pcBrand.textContent = "—";
    pcModel.textContent = "—";
    pcSerial.textContent = "—";
}

findStudentBtn.addEventListener("click", async function () {
    const studentId = studentIdInput.value.trim();

    currentStudent = null;
    clearStudentDisplay();
    setResult("Verification result will appear here.");

    if (!studentId) {
        setResult("Please enter a Student ID.", "error");
        return;
    }

    studentName.textContent = "Searching...";

    try {
        const response = await fetch(
            `${API_URL}/students/${encodeURIComponent(studentId)}`
        );
        const data = await response.json();

        if (!response.ok) {
            studentName.textContent = "—";
            setResult(data.message || "Student Not Found", "error");
            return;
        }

        currentStudent = data;
        studentName.textContent = data.name || "—";
        studentDepartment.textContent = data.department || "—";

        if (!data.serialNumber) {
            pcBrand.textContent = "—";
            pcModel.textContent = "—";
            pcSerial.textContent = "—";
            setResult("No PC Registered", "error");
            return;
        }

        pcBrand.textContent = data.pcBrand || "—";
        pcModel.textContent = data.pcModel || "—";
        pcSerial.textContent = data.serialNumber;
        setResult("Student found. Enter the physical serial number to verify.");
    } catch (error) {
        console.error("Find student error:", error);
        studentName.textContent = "—";
        setResult("Cannot connect to the server. Start the backend first.", "error");
    }
});

verifyBtn.addEventListener("click", async function () {
    if (!currentStudent) {
        setResult("Find a student first.", "error");
        return;
    }

    if (!currentStudent.serialNumber) {
        setResult("No PC Registered", "error");
        return;
    }

    const serialNumber = physicalSerialInput.value.trim();

    if (!serialNumber) {
        setResult("Please enter the physical PC serial number.", "error");
        return;
    }

    setResult("Verifying PC...");

    try {
        const response = await fetch(`${API_URL}/verify`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                studentId: currentStudent.studentId,
                serialNumber: serialNumber
            })
        });

        const data = await response.json();

        if (!response.ok) {
            setResult(data.message || "Verification failed.", "error");
            return;
        }

        if (data.status === "MATCH") {
            setResult("MATCH — Registered PC Verified", "match");
        } else {
            setResult("MISMATCH — Serial Number Does Not Match", "mismatch");
        }
    } catch (error) {
        console.error("Verify error:", error);
        setResult("Cannot connect to the server. Start the backend first.", "error");
    }
});
