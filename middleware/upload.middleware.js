import multer from "multer";


// Storage configure karo
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },

    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    }
});


// Multer middleware banao
const upload = multer({
    storage: storage
});

export default upload;



