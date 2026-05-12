const express = require('express')
const mongoose = require('mongoose')
const app = express()
const cors = require('cors')
const bodyParser = require('body-parser')

app.use(cors())
app.use(express.json())
app.use(bodyParser.urlencoded({extended:true}))
app.use(express.urlencoded({extended:true}))

//const LoginRoutes = require('./routes/LoginRoutes')
const RegisterRoutes = require('./routes/RegisterRoutes')
const RoleRoutes = require('./routes/RoleRoutes')
const DoctorRoutes = require('./routes/DoctorRoutes')
const FileUploadRoutes = require('./routes/FileUploadRoutes')
const ClinicRoutes = require('./routes/ClinicRoutes')
const CityRoutes = require('./routes/CityRoutes')
const StateRoutes = require('./routes/StateRoute')
const AppointRoutes = require('./routes/AppointmentRoutes')
 
//we have to use userRoutes in app.js
//app.use('/login',LoginRoutes) 
app.use('/register',RegisterRoutes)
app.use('/role',RoleRoutes)
app.use('/doctor',DoctorRoutes)
app.use('/FileUpload',FileUploadRoutes)
app.use('/clinic',ClinicRoutes)
app.use('/city',CityRoutes)
app.use('/state',StateRoutes)
app.use('/appointment',AppointRoutes)


mongoose.connect("mongodb://127.0.0.1:27017/node_ods",{},(err)=>{
    if(err){
        console.log("error in db connections....")
    } 
    else{
        console.log("db connected....")
    }
})

const PORT = 4001
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`)
}) 