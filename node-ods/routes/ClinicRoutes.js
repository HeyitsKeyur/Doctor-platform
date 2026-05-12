const express = require('express')
const router = express.Router()
const clinicController = require('../controller/ClinicController')


router.get('/getClinic',clinicController.getClinicData)
router.post('/addClinic',clinicController.addClinic)
router.delete('/delClinic',clinicController.deleteClinic)
router.put('/updateClinic',clinicController.updateClinic)
router.get('/getClinic/:id',clinicController.getClinicById)

module.exports = router