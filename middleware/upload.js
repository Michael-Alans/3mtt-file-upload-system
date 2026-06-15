const multer = require('multer');
const path = require('path');

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|webp/;
  const isTypeValid = allowedTypes.test(path.extname(file.originalname).toLowerCase()) && 
                     allowedTypes.test(file.mimetype);

  if (isTypeValid) {
    return cb(null, true);
  }
  cb(new Error('Format Error: Only images (jpeg, png, webp) allowed!'), false);
};

const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB Limit
  fileFilter: fileFilter
}).single('file'); 

module.exports = upload;