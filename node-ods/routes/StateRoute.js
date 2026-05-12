const express = require('express')
const router = express.Router()
const stateController = require('../controller/StateController')


router.get('/getState',stateController.getStateData)
router.post('/addState',stateController.addState)
router.put('/updateState',stateController.updateState)


module.exports = router