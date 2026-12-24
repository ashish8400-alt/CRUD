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

// fileFilter

const fileFilter = (req, file, cb) => {

    const allowedTypes = [
        "image/jpeg",
        "image/png",
        "application/pdf"
    ];

    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error("Only JPG, PNG and PDF files are allowed!"), false);
    }
};

// Multer middleware banao
// const upload = multer({
//     storage: storage
// });

// const upload = multer({
//     storage: storage,
//     fileFilter: fileFilter
// });


const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 2 * 1024 * 1024
    }
});
export default upload;



