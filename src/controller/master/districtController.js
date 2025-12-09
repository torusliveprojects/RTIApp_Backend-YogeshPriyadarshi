const District = require("../../models/master/districts");

 const addDistrict = async(req,res)=>{
    try{ 
        const {stateId,district} = req?.body;
        if(!stateId || !district){
            return res.status(400).json({
                successful: false,
                message:"input is not available"
            })
        }
      const districtSave = new District({stateId,district})

        const districtSaved = await districtSave.save();
        res.status(200).json({
            successful:true,
            message:`${district} is added`,
            districtSaved
        });
    }catch(err){
        return res.status(400).json({
                successful: false,
                message:"something went wrong"
            })
        }

};

 const fetchDistrict = async(req,res)=>{
    try{ 
        const {stateId} = req?.query;
         if(!stateId){
            return res.status(400).json({
                successful:false,
                message:' id is not available'
            })
        }
        const district = await District.find({stateId});
        res.status(200).json({
            successful:true,
            message:"list of district",
            district
        });
    }catch(err){
        res.status(500).json({
            successful:false,
            message:'something went wrong'
        })
    }
};

const deleteDistrict = async(req,res)=>{
    try{
        const {districtId} = req?.query;
        if(!districtId){
            return res.status(400).json({
                successful:false,
                message:' id is not available'
            })
        }
      const district =  await District.findByIdAndDelete(districtId);
      return res.status(200).json({
        successful:true,
        message:`district is deleted`,
        district
      })
        }catch(err){
            console.error(err);
            res.status(500).json({
                successful:false,
                message:"something went wrong!"
            })
            }
};

module.exports = {addDistrict,deleteDistrict,fetchDistrict};