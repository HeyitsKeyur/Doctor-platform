const roleSchema=require('../schema/RoleSchema')

const addrole = (req,res)=>{
    const role = new roleSchema(req.body)
    role.save((err,data)=>{
        if(err){
            res.status(500).json({
                message:"Error in adding role",
                err:err
            })
        }
        else{
            res.status(201).json({
                message:"Role added successfully",
                data:data
            })
        }
    })
}

const getAllRoles = (req,res)=>{

    roleSchema.find((err,data)=>{
        if(err){
            res.status(500).json({
                message:"Error in fetching Roles",
                err:err
            })
        }
        else{
            if(data!=null || data!=undefined || data.length!=0){
                res.status(200).json({
                    message:"Roles Fetched Successfully",
                    data:data
                })
            }
            else{
                res.status(404).json({
                    message:"Roles Not Found",
                })
            }
        }
    })
}

module.exports={
    addrole,
    getAllRoles
}