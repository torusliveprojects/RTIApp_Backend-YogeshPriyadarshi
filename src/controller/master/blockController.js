const District = require("../../models/master/blocks");

 const addBlock = async(req,res)=>{
    try{ 
        const {districtId, block} = req?.body;
        if(!districtId || !block){
            return res.status(400).json({
                successful: false,
                message:"input is not available"
            })
        }
      const blockSave = new District({districtId,block})

        const blockSaved = await blockSave.save();
        res.status(200).json({
            successful:true,
            message:`${block} is added`,
            blockSaved
        });
    }catch(err){
        return res.status(400).json({
                successful: false,
                message:"something went wrong"
            })
        }

};

 const fetchBlock = async(req,res)=>{
    try{ 
        const {districtId} = req?.query;
         if(!districtId){
            return res.status(400).json({
                successful:false,
                message:' id is not available'
            })
        }
        const block = await District.find({districtId});
        res.status(200).json({
            successful:true,
            message:"list of block",
            block
        });
    }catch(err){
        res.status(500).json({
            successful:false,
            message:'something went wrong'
        })
    }
};

const deleteBlock = async(req,res)=>{
    try{
        const {blockId} = req?.query;
        if(!blockId){
            return res.status(400).json({
                successful:false,
                message:' id is not available'
            })
        }
      const block =  await District.findByIdAndDelete(blockId);
      return res.status(200).json({
        successful:true,
        message:`block is deleted`,
        block
      })
        }catch(err){
            console.error(err);
            res.status(500).json({
                successful:false,
                message:"something went wrong!"
            })
            }
};

module.exports = {addBlock,deleteBlock,fetchBlock};