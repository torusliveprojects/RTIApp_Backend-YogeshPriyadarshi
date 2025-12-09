const mongoose = require("mongoose");

const publicIssueSchema = mongoose.Schema({
    photoUrl:{
        type:String
    },
    issue:{
        type:String
    }
},{timestamp:true});

const PublicIssue  = mongoose.model("publicIssue",publicIssueSchema);
module.exports = PublicIssue;