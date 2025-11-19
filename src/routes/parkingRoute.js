const parkingController = require('../controllers/parkingController')
const express = require('express');
const router = express.Router();

router.get('/parkings', parkingController.getParkings)
router.get('/parkings/:id', parkingController.getParking)
router.post('/parkings', parkingController.addParking)
router.put('/parkings/:id', parkingController.updateParking)
router.delete('/parkings/:id', parkingController.deleteParking)

module.exports = router;