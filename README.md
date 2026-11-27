# Digital PC Permit Verification System

A web-based system designed to improve campus security by digitizing the process of verifying students' personal computers before they leave the university campus.

## 📌 Project Overview

The Digital PC Permit Verification System addresses the challenges of traditional paper-based computer permit verification in universities.

Currently, security guards manually check printed permits and compare the computer's physical serial number with the information written on the permit.

Our system simplifies this process by allowing security guards to retrieve student and registered computer information using a Student ID and verify the computer by comparing its physical serial number with the registered serial number stored in the database.

## 🎯 Problem Statement

The traditional paper-based PC permit verification process has several limitations:

* Manual verification consumes time.
* Paper permits can be lost or damaged.
* Comparing serial numbers manually can cause human errors.
* Verifying computer ownership can be difficult.
* Managing and tracking permit information is challenging.

## 💡 Proposed Solution

We developed a digital verification system that enables security guards to verify registered student computers through a web application.

The guard enters the student's ID to retrieve their information and registered computer details. Then, the guard enters the physical serial number printed on the computer.

The system automatically compares the entered serial number with the registered serial number in the MySQL database and displays the verification result.

## ✨ Features

* **Student Lookup:** Retrieve student information using a Student ID.
* **Computer Information:** Display the registered computer's brand, model, and serial number.
* **Serial Number Verification:** Compare the physical computer serial number with the registered database record.
* **Automatic Verification Result:** Display whether the serial numbers match or mismatch.
* **Database Integration:** Retrieve student and computer records from MySQL.
* **Error Handling:** Handle cases such as students not found, computers not registered, and incorrect serial numbers.
* **Responsive Interface:** Simple interface designed for convenient use.

## 🔄 System Workflow

1. The security guard opens the verification system.
2. The guard enters the student's ID.
3. The system retrieves the student's information from the database.
4. The registered computer details are displayed.
5. The guard checks the physical serial number on the computer.
6. The guard enters the physical serial number into the system.
7. The system compares both serial numbers.
8. The verification result is displayed.

### Verification Results

| Result            | Meaning                                                            |
| ----------------- | ------------------------------------------------------------------ |
| MATCH             | The physical serial number matches the registered computer.        |
| MISMATCH          | The physical serial number does not match the registered computer. |
| Student Not Found | The Student ID does not exist in the database.                     |
| No PC Registered  | The student has no registered computer.                            |

## 🛠️ Technologies Used

| Technology | Purpose                                      |
| ---------- | -------------------------------------------- |
| HTML5      | Application structure                        |
| CSS3       | Styling and responsive interface             |
| JavaScript | Frontend functionality and API communication |
| Node.js    | Backend runtime environment                  |
| Express.js | Backend server and REST API                  |
| MySQL      | Database management                          |
| mysql2     | MySQL database connection                    |
| dotenv     | Environment variable management              |
| CORS       | Cross-origin resource sharing                |

## 🗄️ Database Structure

The system uses two main database tables:

**1. Students**

Stores student information.

* `student_id`
* `full_name`
* `department`

**2. PCs**

Stores registered computer information.

* `student_id`
* `brand`
* `model`
* `serial_number`

The `student_id` connects each registered computer to its owner.

## 📂 Project Structure

```text
Digital_pc_permit_verification/
│
├── index.html
├── verification.css
├── verification.js
├── server.js
├── db.js
├── package.json
├── package-lock.json
├── .env
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

Make sure you have installed:

* Node.js
* MySQL Server
* Visual Studio Code (recommended)

### Step 1: Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
```

Navigate into the project directory:

```bash
cd Digital_pc_permit_verification
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Configure Environment Variables

Create a `.env` file in the root directory:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=digital_pc_permits
PORT=3000
```

Replace `your_mysql_password` with your MySQL password.

### Step 4: Configure the Database

Create a MySQL database named:

```sql
CREATE DATABASE digital_pc_permits;
```

Ensure the database contains the `students` and `pcs` tables with the columns described in the Database Structure section.

### Step 5: Start the Application

Run:

```bash
npm start
```

The server will run at:

```text
http://localhost:3000
```

Open the address in your browser to access the verification interface.

## 🔗 API Endpoints

| Method | Endpoint                   | Description                                    |
| ------ | -------------------------- | ---------------------------------------------- |
| GET    | `/api/test-db`             | Check database connection                      |
| GET    | `/api/students/:studentId` | Retrieve student and registered PC information |
| POST   | `/api/verify`              | Verify a physical PC serial number             |

### Verification API Example

**Request:**

```json
{
  "studentId": "JU/1234/15",
  "serialNumber": "ABC123456"
}
```

**Successful response:**

```json
{
  "status": "MATCH",
  "message": "MATCH — Registered PC Verified"
}
```

## 🚀 Future Improvements

* Camera-based serial number scanning.
* Optical Character Recognition (OCR) for automatic serial number extraction.
* Digital permit generation.
* Verification history and reporting.
* Administrator dashboard for managing student and computer registrations.
* Integration with the university student information system.

## 🎯 Project Objectives

* Improve campus security.
* Reduce manual verification time.
* Minimize human errors during verification.
* Digitize the traditional paper-based permit process.
* Make computer ownership verification more reliable.

## 👥 Target Users

* University security guards
* Students
* University administrators

## 📌 Project Status

**Prototype – Development in Progress**

Developed as a hackathon project to address a real-world campus security challenge.

---

**Digital PC Permit Verification System**

*Making campus computer verification faster, easier, and more reliable.*
