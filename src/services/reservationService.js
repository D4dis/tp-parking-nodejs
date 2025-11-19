const reservationRepository = require('../repositories/reservationRepository')

exports.getReservations = () => {
  return reservationRepository.getReservations()
}

exports.getReservation = (id) => {
  return reservationRepository.getReservation(id)
}

exports.addReservation = (reservation) => {
  reservationRepository.addReservation(reservation)
}

exports.updateReservation = (id, reservation) => {
  reservationRepository.updateReservation(id, reservation)
}

exports.deleteReservation = (id) => {
  reservationRepository.deleteReservation(id)
}

exports.getReservationsByParkingId = (id) => {
  return reservationRepository.getReservationsByParkingId(id)
}

exports.getReservationsByParkingAndReservationId = (parkingId, reservationId) => {
  return reservationRepository.getReservationsByParkingAndReservationId(parkingId, reservationId)
}

exports.addReservationToParking = (parkingId, reservation) => {
  reservationRepository.addReservationToParking(parkingId, reservation)
}

exports.updateReservationFromParking = (parkingId, reservationId, reservation) => {
  reservationRepository.updateReservationFromParking(parkingId, reservationId, reservation)
}

exports.deleteReservationFromParking = (parkingId, reservationId) => {
  reservationRepository.deleteReservationFromParking(parkingId, reservationId)
}