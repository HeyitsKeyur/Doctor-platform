const mongoose=require('mongoose')
const Schema = mongoose.Schema

const AppointSchema = new Schema({
    patientId:{
        type:Schema.Types.ObjectId,
        ref:'register'
    },
    docId:{
        type:Schema.Types.ObjectId,
        ref:'doctor'
    },
    clinicId:{
        type:Schema.Types.ObjectId,
        ref:'clinic'
    },
    date:{
        type:String
    },
    time:{
        type:String
    },
    complain:{
        type:String
    },
    
})

module.exports = mongoose.model('appintment',AppointSchema)
