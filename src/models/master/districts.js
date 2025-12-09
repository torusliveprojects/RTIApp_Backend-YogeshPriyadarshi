
const mongoose = require("mongoose");

const districtSchema = new mongoose.Schema({
    stateId:{ type: mongoose.Schema.Types.ObjectId, 
        ref: "State", 
        required: true
     },
    district:{
        type:String,
        required:true,
        unique:true
    }
}, { timestamps: true });

module.exports = mongoose.model("District",districtSchema);

