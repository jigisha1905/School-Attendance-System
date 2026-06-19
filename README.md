# 📘 School Management System

## 1️⃣ Project Overview

The **School Management System** is a full-stack web application developed using the **MERN stack** to digitize and simplify daily school operations. It provides separate dashboards for **Admin** and **Teacher** users, enabling efficient management of students, classes, subjects, attendance, holidays, and teacher leaves.

The system emphasizes secure access, organized data management, and accurate attendance tracking while maintaining academic year consistency and preventing duplicate records.

---

# 2️⃣ Technologies Used

### Frontend

* HTML5
* CSS3
* JavaScript
* Bootstrap

### Backend

* Node.js
* Express.js

### Database

* MongoDB

### Tools

* MongoDB Compass
* Mongosh
* Thunder Client
* Git & GitHub

---

# 3️⃣ Core Features

## 👩‍💼 Admin Module

* Secure login and logout
* Admin dashboard
* Create and manage classes
* Add and manage subjects
* Manage teachers and students
* View attendance records
* Manage academic years

## 👨‍🏫 Teacher Module

* Secure login
* Teacher dashboard
* Mark attendance
* View attendance records
* Apply for leave

## 📅 Attendance Management

* Attendance stored with:

  * Student
  * Class
  * Subject
  * Date
  * Status (Present/Absent)
  * Academic Year
* Duplicate attendance prevention
* Date-wise filtering
* Academic year-wise filtering

## 📆 Holiday & Leave Management

* Holiday records maintained by the system
* Teachers can submit leave requests
* Leave information stored and managed centrally

---

# 4️⃣ Database Collections

* users
* students
* classes
* subjects
* attendances
* holidays
* teacherleaves

---

# 5️⃣ Authentication & Security

* Role-based authentication
* Protected routes for Admin and Teacher
* Secure login system
* Backend validation before storing data

---

# 6️⃣ Project Workflow

1. User logs into the system based on their role.
2. The Admin manages classes, subjects, teachers, and students.
3. Teachers access their dashboard and select the appropriate class and subject.
4. Attendance is marked for students on a selected date.
5. The system stores attendance along with the academic year.
6. Duplicate attendance entries are prevented using database constraints.
7. Attendance records can be filtered by date and academic year.
8. Teachers can submit leave requests, and holidays are managed within the system.

---

# 7️⃣ Key Implementation Highlights

* Used MongoDB `ObjectId` references to establish relationships between collections.
* Implemented RESTful APIs for CRUD operations.
* Added backend validation to maintain data integrity.
* Standardized academic year data across records.
* Prevented duplicate attendance using a MongoDB unique index.
* Stored dates consistently for accurate filtering and querying.
* Built responsive dashboards for different user roles.

---

# 8️⃣ Learning Outcomes

* Built a full-stack web application using MongoDB, Express.js, Node.js, HTML, CSS, JavaScript, and Bootstrap.
* Implemented role-based authentication and authorization for Admin and Teacher users.
* Designed relational data structures in MongoDB using `ObjectId` references.
* Developed RESTful APIs and performed CRUD operations across multiple modules.
* Prevented duplicate attendance records and ensured data integrity through backend validation.
* Gained practical experience with attendance tracking, academic year management, and efficient database querying.
* Strengthened debugging, API testing, and version control skills using Thunder Client, Git, and GitHub.
