import multer from 'multer';

const storage = multer.memoryStorage();

const audioUpload = multer({
    storage: storage,
    limits: {
        fileSize: 10 * 1024 * 1024, // 10 MB
    },
    fileFilter: (req, file, cb) => {
        const allowedTypes = [
            "audio/mpeg",
            "audio/mp3",
            "audio/wav",
            "audio/webm",
            "audio/ogg",
            "audio/mp4"
        ];

        if(allowedTypes.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new Error("Only audio files are allowed"));
        }
    }
})

export default audioUpload