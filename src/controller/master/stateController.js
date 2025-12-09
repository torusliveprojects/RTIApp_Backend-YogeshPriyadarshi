const State = require("../../models/master/states");

 const addState = async(req,res)=>{
    try{ 
        const {state} = req?.body;
        if(!state){
            return res.status(400).json({
                successful: false,
                message:"input is not available"
            })
        }
      const stateSave = new State({
        state
      })

        const stateSaved = await stateSave.save();
        res.status(200).json({
            successful:true,
            message:`${state} is added`,
            stateSaved
        });
    }catch(err){
        return res.status(400).json({
                successful: false,
                message:"something went wrong"
            })
        }

};

 const fetchState = async(req,res)=>{
    try{ 
        const state = await State.find({});
        res.status(200).json({
            successful:true,
            message:"list of state",
            state
        });
    }catch(err){
        res.status(500).json({
            successful:false,
            message:'something went wrong'
        })
    }
};

const deleteState = async(req,res)=>{
    try{
        const {id} = req?.query;
        if(!id){
            return res.status(400).json({
                successful:false,
                message:' id is not available'
            })
        }
      const state =  await State.findByIdAndDelete(id);
      return res.status(200).json({
        successful:true,
        message:`${state} is deleted`,
        language
      })
        }catch(err){
            console.error(err);
            res.status(500).json({
                successful:false,
                message:"something went wrong!"
            })
            }
};

module.exports = {addState,deleteState,fetchState};