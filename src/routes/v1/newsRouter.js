const express = require("express");
const multer = require('multer');
const NewsPost = require("../../models/newsPost");
// const NotifcationToken = require("../../models/notificationToken");
const { admin } = require("../../utils/firebase");
const { default: axios } = require("axios");
 const { Storage } = require("@google-cloud/storage");
const path = require("path");
const { uploadMedia } = require("../../middleware/uploadMediaOnGCP");

// config of gcp storage...
 const uploadGCP = multer({ dest: "uploads/" }); // temp folder
 const storage = new Storage({ keyFilename: "./cool-ruler-upload.json" }); //relative path
 const bucket = storage.bucket("bucketrtiexpress");  // name of bucket of gcp.
const feedbackRouter = require("./newsFeedbackRouter");
const { upload, changeStatus, updateNews } = require("../../controller/news/newsMakingController");
const { fetch, fetchPending, fetchByUserId } = require("../../controller/news/newsFetchingController");
const { checkUser } = require("../../middleware/authMiddleware");
const router = express.Router();

//feedback router
router.use("/feedback", feedbackRouter);

// Route: upload file to GCS
router.post("/upload",checkUser, uploadGCP.single("media"), uploadMedia, upload );

router.patch('/updateNews', checkUser, uploadGCP.single('media'), updateNews);

// fetch news based on pending
router.get('/fetchPending',checkUser, fetchPending );

// mediator will change status pending=>approved or pending=>rejected
router.patch('/changeStatus',checkUser, changeStatus);
 
// fetch news based on language, location and category 
router.get('/fetch', fetch );
// fetch news by id.
router.get("/fetchByUserId", checkUser, fetchByUserId );
//fetch all news irrespective of status or language.
router.get('/fetchallnews', async (req, res) => {
  try { 
    const news = await NewsPost.find({});
       res.status(200).json({message:"all news",news});
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: " failed news fetching" });
  }
});

module.exports = router;
