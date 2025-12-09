const NewsPost = require("../../models/newsPost");

const fetch = async (req, res) => {
  try {
    const { language, category, location } = req.query;
    const filter = {};
    filter.status = "Approved";
    if (language) filter.language = language;
    if (category) filter.category = category;
    if (location) filter.category = location;

    const news = await NewsPost.find(filter);
    res.status(200).json({
      successful: true,
      message: "all Approved news!!!",
      news,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: " failed news fetching" });
  }
};
// fetch news by id of user. 
const fetchByUserId = async (req, res) => {
  try {
    const _id = user?._id;
    if (!_id) {
      return res.status(500).json({
        message: "user id is not available!!",
      });
    }
    const filter = {userId:_id, status:req?.body?.status}
    const news = await NewsPost.find(filter);
    res.status(200).json({
      successful:true,
      message: "done news fetch by user id",
      news,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      successful:false,
      message: "something went wrong!!!",
    });
  }
};
// fetch news based on pending
const fetchPending = async (req, res) => {
  try {
     const user = req.user;
        if(user?.role!= "Admin" && user?.role != "Moderator"){
            return res.status(401).json({
                successfull:false,
                message:"forbbiden api for general user!!!"
            })
        }
    const filter = { status: "Pending" };
    const { language, category, location } = req.query;
    if (language) filter.language = language;
    if (category) filter.category = category;
    if (location) filter.location = location;
    const news = await NewsPost.find(filter);
    res.json({
      message: "successful fetch pending news!!!",
      news,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: " failed news fetching" });
  }
};

const fetchAllNews = async (req, res) => {
  try {
    const news = await NewsPost.find({});
    res.status(200).json({ message: "all news", news });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: " failed news fetching" });
  }
};

module.exports = { fetch, fetchByUserId, fetchAllNews, fetchPending };
