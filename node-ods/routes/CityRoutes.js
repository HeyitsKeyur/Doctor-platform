const express = require('express')
const router = express.Router()
const cityController = require('../controller/CityController')


router.get('/getCity',cityController.getCityData)
router.post('/addCity',cityController.addCity)
router.put('/updateCity',cityController.updateCity)

module.exports = router