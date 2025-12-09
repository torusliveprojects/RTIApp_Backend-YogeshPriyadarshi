const express = require("express");
const { default: axios } = require("axios");

const Router = express.Router();

// Third party api
Router.get("/India",async(req, res)=>{
    try{
        const key=process.env.NEWS_THIRD_PARTY;
        const news = await axios.get(`https://newsdata.io/api/1/latest`,
        {params:{
            apikey:key,
            country: 'in',
            language: req.query.lang || 'en'

        }});
    console.log(" news form third api", news.data);
    res.send(news?.data);
    }catch(err){
        console.error(err);
        res.status(500).json({ message: " failed news fetching" });
    }
});
// international third api 
Router.get("/InternationalTelgu",async(req, res)=>{
    try{
        const key=process.env.NEWS_THIRD_PARTY;
        const news = await axios.get(`https://newsdata.io/api/1/latest`,
        {params:{
            apikey:key,
            q: 'India',
            language: req.query.lang || 'te'

        }});
    console.log(" news form third api", news.data);
    res.send(news?.data);
    }catch(err){
        console.error(err);
        res.status(500).json({ message: " failed news fetching" });
    }
});

Router.get("/International",async(req, res)=>{
    try{
        const key=process.env.NEWS_THIRD_PARTY;
        const news = await axios.get(`https://newsdata.io/api/1/latest`,
        {params:{
            apikey:key,
            q: 'India',
            language: req.query.lang || 'en'

        }});
    console.log(" news form third api", news.data);
    res.send(news?.data);
    }catch(err){
        console.error(err);
        res.status(500).json({ message: " failed news fetching" });
    }
});


module.exports = Router;
