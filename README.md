# Cloudinary File Upload Service

A robust Express.js API designed to handle secure image uploads using `Multer` for client-side validation and file-size constraints, and streaming files dynamically to `Cloudinary` using memory storage.

This project was built as part of the Software Development NextGen Cohort milestone assessments.

## 🚀 Features
* **Multipart Form-Data Parsing**: Handles binary files seamlessly using Multer.
* **In-Memory Buffering**: Uploads files directly to the cloud without writing to local disk space, making it perfect for serverless or ephemeral environments.
* **Strict Type Validation**: Only allows image files (`jpeg`, `jpg`, `png`, `webp`).
* **Size Enforcement**: Rigidly blocks files exceeding a `5MB` limit with semantic HTTP responses.
* **Environment Separation**: Secure credential management via isolated configuration variables.

## 🛠️ Tech Stack & Architecture
* **Runtime**: Node.js
* **Framework**: Express.js
* **Middleware**: Multer (configured with `memoryStorage`)
* **Cloud Storage**: Cloudinary Node.js SDK
* **Package Manager**: `pnpm`

---

## ⚙️ Installation & Local Setup

### 1. Clone and Navigate to the Repository
```bash
git clone <your-repository-url>
cd file-upload-system