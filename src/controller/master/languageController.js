const Languages = require("../../models/master/languages");

 const addLanguage = async(req,res)=>{
    try{ 
        const {code,name,nativeName,direction,isActive} = req.body;
        if(!code || !name || ! nativeName){
            return res.status(400).json({
                successful: false,
                message:"input is not available"
            })
        }
        const languageSave = new Languages({
            code,
            name,
            nativeName,
            direction,
            isActive
        });

        const languageSaved = await languageSave.save();
        res.status(200).json({
            successful:true,
            message:`${name} is added`,
            languageSaved
        });
    }catch(err){
        return res.status(400).json({
                successful: false,
                message:"something went wrong"
            })
        }

};

 const fetchLanguage = async(req,res)=>{
    try{ 
        const language = await Languages.find({isActive:true});
        res.status(200).json({
            successful:true,
            message:"list of language",
            language
        });
    }catch(err){
        res.status(500).json({
            successful:false,
            message:'something went wrong'
        })
    }
};

const deleteLanguage = async(req,res)=>{
    try{
        const {id} = req?.query;
        if(!id){
            return res.status(400).json({
                successful:false,
                message:' id is not available'
            })
        }
      const language =  await Languages.findByIdAndDelete(id);
      return res.status(200).json({
        successful:true,
        message:"language is deleted",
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



module.exports = {addLanguage,fetchLanguage,deleteLanguage};