const express =  require('express')
const router = express.Router()
const appointController = require('../controller/AppointmentController')

router.get('/get',appointController.get)
router.post('/add',appointController.addAppoint)
router.delete('/delete/:id',appointController.deleteAppoint)
router.put('/update/:id',appointController.updateAppoint)
router.get('/get/:id',appointController.getAppointById)
router.get('/getbyid/:id',appointController.getAppoint)



module.exports = router