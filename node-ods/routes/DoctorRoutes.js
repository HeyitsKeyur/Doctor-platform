const express =  require('express')
const router = express.Router()
const doctorController = require('../controller/DoctorController')

router.get('/getDoc',doctorController.getDoctorData)
router.post('/adddoc',doctorController.addDoctor)
router.delete('/deleteDoc/:id',doctorController.deleteDoctor)
router.put('/updateDoc/:id',doctorController.updateDoctor)
router.get('/getDoc/:id',doctorController.getDoctorById)
router.get('/docbyloc',doctorController.getDoctorDataByLoc)


module.exports = router