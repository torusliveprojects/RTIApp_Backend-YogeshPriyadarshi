const { Storage } = require('@google-cloud/storage');

 const uploadGCP = multer({ dest: "uploads/" }); // temp folder
 const storage = new Storage({ keyFilename: "./cool-ruler-upload.json" }); //relative path
 const bucket = storage.bucket("bucketrtiexpress");  // name of bucket of gcp.
 

module.exports = uploadGCP;