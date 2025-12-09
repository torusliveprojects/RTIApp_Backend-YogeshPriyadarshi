const multer = require("multer");
const path = require("path");
const { Storage } = require("@google-cloud/storage");

const keyFile = JSON.parse(process.env.GCP_UPLOAD);
keyFile.private_key = keyFile.private_key.replace(/\\n/g, "\n");

const uploadGCP = multer({ dest: "uploads/" }); // temp local folder

// GCP setup
const storage = new Storage({
  projectId: keyFile.project_id,
  credentials: {
    client_email: keyFile.client_email,
    private_key: keyFile.private_key,
  },
});
// const storage = new Storage({keyFilename}); 
const bucket = storage.bucket("bucketrtiexpress"); // bucket name

// Upload function
const uploadMedia = async (req, res, next) => {
  try {
    const file = req.file;
    console.log("first,",file);
    if (!file || !file.path) {
      return res.status(400).json({ message: "Photo or video is required" });
    }

    // ✅ Detect type
    const isImage = file.mimetype.startsWith("image");
    const isVideo = file.mimetype.startsWith("video");

    if (!isImage && !isVideo) {
      return res.status(400).json({ message: "Only images or videos are allowed" });
    }

    // ✅ Folder selection
    const folder = isImage ? "images" : "videos";

    // ✅ Unique filename inside folder
    const gcsFileName = `${folder}/${Date.now()}-${file.originalname}`;

    // ✅ Upload to GCS
    await bucket.upload(file.path, {
      destination: gcsFileName,
    });

    // ✅ Public URL
    const fileUrl = `https://storage.googleapis.com/${bucket.name}/${gcsFileName}`;

    req.fileUrl = fileUrl;
    next();
  
  } catch (err) {
    console.error("Upload error:", err);
     return res.status(500).json({ success: false, message: "Upload failed" });
  }
};

module.exports = { uploadGCP, uploadMedia };
