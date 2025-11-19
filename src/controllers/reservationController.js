const reservationService = require('../services/reservationService')

exports.getReservations = (req, res) => {
  res.status(200).json(reservationService.getReservations())
}

exports.getReservation = (req, res) => {
  const id = parseInt(req.params.id)
  res.status(200).json(reservationService.getReservation(id))
}

exports.addReservation = (req, res) => {
  const reservation = req.body
  reservationService.addReservation(reservation)
  res.status(200).json(reservationService.getReservations())
}

exports.updateReservation = (req, res) => {
  const id = parseInt(req.params.id)
  const reservation = req.body
  reservationService.updateReservation(id, reservation)
  res.status(200).json(reservationService.getReservations())
}

exports.deleteReservation = (req, res) => {
  const id = parseInt(req.params.id)
  reservationService.deleteReservation(id)
  res.status(200).json(reservationService.getReservations())
}

exports.getReservationsByParkingId = (req, res) => {
  const id = parseInt(req.params.id)
  res.status(200).json(reservationService.getReservationsByParkingId(id))
}

exports.getReservationsByParkingAndReservationId = (req, res) => {
  const parkingId = parseInt(req.params.id)
  const reservationId = parseInt(req.params.idreservation)
  res.status(200).json(reservationService.getReservationsByParkingAndReservationId(parkingId, reservationId))
}

exports.addReservationToParking = (req, res) => {
  const parkingId = parseInt(req.params.id)
  const reservation = req.body
  reservationService.addReservationToParking(parkingId, reservation)
  res.status(200).json(reservationService.getReservationsByParkingId(parkingId))
}

exports.updateReservationFromParking = (req, res) => {
  const parkingId = parseInt(req.params.id)
  const reservationId = parseInt(req.params.idreservation)
  const reservation = req.body
  reservationService.updateReservationFromParking(parkingId, reservationId, reservation)
  res.status(200).json(reservationService.getReservationsByParkingId(parkingId))
}

exports.deleteReservationFromParking = (req, res) => {
  const parkingId = parseInt(req.params.id)
  const reservationId = parseInt(req.params.idreservation)
  reservationService.deleteReservationFromParking(parkingId, reservationId)
  res.status(200).json(reservationService.getReservationsByParkingId(parkingId))
}