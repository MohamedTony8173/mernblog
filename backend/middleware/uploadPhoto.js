import path from "path";
import multer from "multer";

const photoStorage = multer.diskStorage({
  destination: function (request, file, callback) {
    callback(null, path.join(import.meta.dirname, "../images"));
  },
  filename: function (request, file, callback) {
    if (file) {
      callback(
        null,
        new Date().toISOString().replace(/:/g, "-") + file.originalname,
      );
    } else {
      callback(null, false);
    }
  },
});

const photoUpload = multer({
  storage: photoStorage,
  fileFilter: function (req, file, callback) {
    if (file.mimetype.startsWith("image")) {
      callback(null, true);
    } else {
      callback({ message: "Unsupported file format" });
    }
  },
  limits: { fileSize: 1024 * 1024 },
});

export default photoUpload;
