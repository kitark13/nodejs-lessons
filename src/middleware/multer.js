import multer from "multer";

export const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 3 * 1024 * 1024, // 3mb
  },
  fileFilter: (req, flie, callback) => {
    const fileTypes = ["image/jpeg", "image/png"];

    if (fileTypes.includes(flie.mimetype)) {
      callback(null, true);
    } else {
      callback(new Error("Invalid file type"), false);
    }
  },
});
