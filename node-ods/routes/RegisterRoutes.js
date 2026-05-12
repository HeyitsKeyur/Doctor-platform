const express =  require('express')
const router = express.Router()
const registerController = require('../controller/RegisterController')

router.get('/getregiuser',registerController.getUserData)
router.post('/regiuser',registerController.regiUser)
router.post('/loginuser',registerController.loginUser)
router.delete('/deleteuser/:id',registerController.deleteUser)
router.get('/userrole',registerController.getUserDataWithRole)
router.get('/getregiuser/:id',registerController.getUserById)



module.exports = router