const NewsPost = require("../../models/newsPost");
const NotifcationToken = require("../../models/notificationToken");
const { admin } = require("../../utils/firebase");

// Route: upload file to GCS
const upload =   async (req, res) => {
    try {
      const fileUrl = req.fileUrl;

      const { headline, description, location, category, language } = req.body;
      const role = req?.user?.role;
      if (!headline || !description || !location || !category || !language) {
        return res.status(400).json({ message: "All fields are required" });
      }
      //const status = role == "Reporter" ? "Approved" : "Pending";
       const status = "Approved"
      // Save in MongoDB
      const saveNews = {
        userId: req?.user?._id,
        headline,
        description,
        location,
        category,
        language,
        status,
        media: fileUrl,
      };

      const post = new NewsPost(saveNews);
      const news = await post.save();

      // notification
      if (role == "Reporter") {
        const allTokens = await NotifcationToken.find({});
        const tokens = allTokens.map((t) => t.token);
        //     console.log("list of token",tokens);
        if (!tokens.length)
          return res
            .status(500)
            .json({ message: "notification to user is not send!!!" });
        const title = news?.headline;
        const body = news?.description;
        const message = {
          tokens,
          notification: { title, body },
        };

        const response = await admin.messaging().sendEachForMulticast(message);
        const failedTokens = [];
        response.responses.forEach((resp, i) => {
          if (!resp.success) {
            failedTokens.push(tokens[i]);
          }
        });
        return res.status(201).json({
          message:
            "News uploaded successfully and notification is send to user!!! ",
          news: news,
          failedUser: failedTokens,
        });
      } else {
        return res.status(201).json({
          message: "News uploaded successfully and wait for approval! ",
          news: news,
        });
      }
    } catch (err) {
      console.error(err);
      res.status(500).send("Upload failed");
    }
  };

// mediator will change status pending=>approved or pending=>rejected
const changeStatus=  async (req, res) => {
  try { 
    const _id = req.body?.id;
    const status=req?.body?.status;
    const news = await NewsPost.findByIdAndUpdate(_id, {status}, { new: true });
    if(status=="Approved"){
   // as soon as news is approved send notification to all user
   const allTokens = await NotifcationToken.find({});
   const tokens = allTokens.map((t) => t.token);
//     console.log("list of token",tokens);

    if (!tokens.length) return res.send("No tokens to send");
    const title = news?.headline;
     const  body= news?.description;
    const message = {
      tokens,
      notification: { title, body },
    };

  const response = await admin.messaging().sendEachForMulticast(message);
    const failedTokens = [];
    response.responses.forEach((resp, i) => {
     if (!resp.success) {
       failedTokens.push(tokens[i]);
      }
    });

    }else if(status=="rejected"){
       const userId = news?.userId;
       const token = await NotifcationToken.findOne({userId});

    if (!token) return res.send("No tokens to send");
    const title = news?.headline;
    const body= news?.description;
    const message = {
      token,
      notification: { title, body },
    };
    const response = await admin.messaging().send(message);
    }
       res.json({
        message:`status of news is changed to ${req?.body?.status}`,
        news
       });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: " failed news fetching" });
  }
};

const updateNews = async (req, res) => {
    try {
      const fileUrl = req.fileUrl;
      const { headline, description, location, category, language } = req.body;
      const role = req?.user?.role;
      if (!headline || !description || !location || !category || !language) {
        return res.status(400).json({ message: "All fields are required" });
      }
      const status = role == "Reporter" ? "Approved" : "Pending";

      // Save in MongoDB
      const saveNews = {
        userId: req?.user?._id,
        headline,
        description,
        location,
        category,
        language,
        status,
        media: fileUrl,
      };

      const post = new NewsPost(saveNews);
      const news = await post.save();

      // notification
      if (role == "reporter") {
        const allTokens = await NotifcationToken.find({});
        const tokens = allTokens.map((t) => t.token);
        //     console.log("list of token",tokens);
        if (!tokens.length)
          return res
            .status(500)
            .json({ message: "notification to user is not send!!!" });
        const title = news?.headline;
        const body = news?.description;
        const message = {
          tokens,
          notification: { title, body },
        };

        const response = await admin.messaging().sendEachForMulticast(message);
        const failedTokens = [];
        response.responses.forEach((resp, i) => {
          if (!resp.success) {
            failedTokens.push(tokens[i]);
          }
        });
        return res.status(201).json({
          message:
            "News uploaded successfully and notification is send to user!!! ",
          news: news,
          failedUser: failedTokens,
        });
      } else {
        return res.status(201).json({
          message: "News uploaded successfully and wait for approval! ",
          news: news,
        });
      }
    } catch (err) {
      console.error(err);
      res.status(500).send("Upload failed");
    }
  };

  module.exports = {upload, changeStatus,updateNews};
