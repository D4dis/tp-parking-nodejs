const reservationController = require('../controllers/reservationController')
const express = require('express');
const router = express.Router();

router.get('/reservations', reservationController.getReservations)
router.get('/reservations/:id', reservationController.getReservation)
router.post('/reservations', reservationController.addReservation)
router.put('/reservations/:id', reservationController.updateReservation)
router.delete('/reservations/:id', reservationController.deleteReservation)

router.get('/parkings/:id/reservations', reservationController.getReservationsByParkingId)
router.get('/parkings/:id/reservations/:idreservation', reservationController.getReservationsByParkingAndReservationId)
router.post('/parkings/:id/reservations', reservationController.addReservationToParking)
router.put('/parkings/:id/reservations/:idreservation', reservationController.updateReservationFromParking)
router.delete('/parkings/:id/reservations/:idreservation', reservationController.deleteReservationFromParking)


module.exports = router;