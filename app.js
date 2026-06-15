const express = require('express');
const upload = require('./middleware/upload');
const cloudinary = require('./config/cloudinary');

const app = express();

app.post('/api/upload', (req, res) => {
  // Execute the upload middleware
  upload(req, res, (err) => {
    // 1. Validation Failures (Multer errors)
    if (err) {
      return res.status(400).json({ success: false, error: err.message });
    }

    // 2. No File Attached
    if (!req.file) {
      return res.status(400).json({ success: false, error: "Please provide a file." });
    }

    // 3. Start Cloudinary Upload Stream
    const stream = cloudinary.uploader.upload_stream(
      { folder: "student_uploads" },
      (error, result) => {
        if (error) {
            console.log("❌ CLOUDINARY ERROR DETAILS:", error); // <--- ADD THIS TEMP LOG
          return res.status(502).json({ success: false, error: "Cloudinary Error" });
        }
        // Success!
        res.status(200).json({
          success: true,
          url: result.secure_url,
          id: result.public_id
        });
      }
    );

    // Push the file buffer into the stream
    stream.end(req.file.buffer);
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server live on http://localhost:${PORT}`));