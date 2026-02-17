# 📘 School Management System

A full-stack School Management System built using the MERN stack that allows administrators and teachers to manage students, classes, attendance, subjects, holidays, and teacher leaves efficiently.

---

## 🚀 Project Overview

This project is designed to digitize school operations.  
It provides role-based access (Admin & Teacher) and enables smooth attendance marking, class management, and academic tracking.  

The system ensures structured data storage, real-time updates, and proper academic year handling.

---

## 🎯 Features

### 👩‍💼 Admin Features
- Admin Dashboard  
- Create & Manage Classes   
- Add / Manage Subjects  
- Manage Users (Teachers & Students)  
- View Attendance Records     
- Academic Year Management  
- Secure Login & Logout  

### 👨‍🏫 Teacher Features
- Teacher Dashboard  
- Mark Attendance (Date-wise & Subject-wise)  
- View Attendance Records  
- Apply for Leave    

### 📅 Attendance System
- Attendance stored with:  
  - Student  
  - Class  
  - Subject  
  - Date  
  - Status (Present / Absent)  
  - Academic Year  
- Duplicate attendance prevention (Unique Index)  
- Date-based filtering  
- Academic year-based filtering  

### 🔐 Authentication & Authorization
- Role-based access (Admin / Teacher)  
- Protected routes  
- Secure login system  

---

## 🛠️ Tech Stack

### 🌐 Frontend 
- HTML5  
- CSS3  
- JavaScript 
- Bootstrap   

### 🖥️ Backend
- Node.js  
- Express.js  

### 🗄️ Database
- MongoDB  

### 🔧 Tools Used
- MongoDB Compass  
- Mongosh (MongoDB Shell)  
-Thunder Client (VS Code)
- Git & GitHub  

---

## 🗂️ Database Collections
- users  
- students  
- classes  
- subjects  
- attendances  
- holidays  
- teacherleaves  

---

## 🧠 Key Learning & Implementation Highlights
- Implemented proper data relationships using ObjectId references  
- Handled date filtering using ISODate format  
- Fixed academic year migration issue in existing records  
- Prevented duplicate attendance using MongoDB unique index  
- Implemented backend validation  
- Role-based UI rendering  
- Clean and responsive dashboard layout  

---

## 📸 Core Modules
- Admin Panel  
- Teacher Panel  
- Attendance Management   
- Leave Management  
- Holiday Management  

---

## 🔒 Data Integrity Features
- Academic Year field standardization  
- Duplicate attendance prevention  
- Indexed queries for faster performance  
- Consistent date storage using ISODate  

---
