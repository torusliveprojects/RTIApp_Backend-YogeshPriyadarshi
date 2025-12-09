const express = require("express");
const multer = require("multer");
const PublicIssue = require("../../models/publicIssue");
 const { Storage } = require("@google-cloud/storage");
const { uploadMedia } = require("../../middleware/uploadMediaOnGCP");


// config of gcp storage...
 const uploadGCP = multer({ dest: "uploads/" }); // temp folder
 const storage = new Storage({ keyFilename: "./cool-ruler-upload.json" }); //relative path
 const bucket = storage.bucket("bucketrtiexpress");  // name of bucket of gcp.

const Router = express.Router();

Router.post("/issue",uploadGCP.single("media"),uploadMedia, async(req, res)=>{
    try{
        const {issue} = req?.body;
    if(!issue){
        return res.status(500).json({message:"all fields are require"});
    } 
    //  const file = req?.file;
    // // ✅ Validate file
    // if (!file || !file.path) {
    //   return res.status(400).json({ message: "Media file is required" });
    // }
    //    // Detect type
    // const isImage = file.mimetype.startsWith("image");
    // if(!isImage){
    //     return res.status(400).json({ message: "only image is required" });
    // }
         // Upload to GCS
        // const gcsFileName = Date.now() + "-" + file.originalname;    //unique name
        // await bucket.upload(file.path, {
        //   destination: gcsFileName,
        // });

        // // Make file public
        // await bucket.file(gcsFileName).makePublic();

        // Public URL
    // const photoUrl = `https://storage.googleapis.com/${bucket.name}/${gcsFileName}`;
    const photoUrl = req.fileUrl;
    const saveIssue = new PublicIssue({photoUrl, issue});
    const savedIssue = await saveIssue.save();
    return res.status(200).json({
        message:"issue added.",
        savedIssue
    })
    }catch(err){
        res.status(500).json({
            message:"something went wrong!!!"
        })
    }
})


module.exports = Router