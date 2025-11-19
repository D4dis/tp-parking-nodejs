const reservations = require('../../reservations.json')

exports.getReservations = () => {
  return reservations
}

exports.getReservation = (id) => {
  return reservations.find(reservation => reservation.id === id)
}

exports.addReservation = (reservation) => {
  reservations.push(reservation)
}

exports.updateReservation = (id, reservation) => {
  let reservationToUpdate = reservations.find(reservation => reservation.id === id)
  reservationToUpdate.id = reservation.id
  reservationToUpdate.clientName = reservation.clientName
  reservationToUpdate.vehicle = reservation.vehicle
  reservationToUpdate.licensePlate = reservation.licensePlate
  reservationToUpdate.checkin = reservation.checkin
  reservationToUpdate.checkout = reservation.checkout
  reservationToUpdate.ok = reservation.ok
}

exports.deleteReservation = (id) => {
  let reservationToDelete = reservations.find(reservation => reservation.id === id)
  reservations.splice(reservations.indexOf(reservationToDelete), 1)
}

exports.getReservationsByParkingId = (id) => {
  return reservations.filter(reservation => reservation.parkingId === id)
}

exports.getReservationsByParkingAndReservationId = (parkingId, reservationId) => {
  return reservations.filter(reservation => reservation.parkingId === parkingId && reservation.id === reservationId)
}

exports.addReservationToParking = (parkingId, reservation) => {
  reservation.parkingId = parkingId
  reservations.push(reservation)
}

exports.updateReservationFromParking = (parkingId, reservationId, reservation) => {
  let reservationToUpdate = reservations.find(reservation => reservation.id === reservationId)
  reservationToUpdate.id = reservation.id
  reservationToUpdate.clientName = reservation.clientName
  reservationToUpdate.vehicle = reservation.vehicle
  reservationToUpdate.licensePlate = reservation.licensePlate
  reservationToUpdate.checkin = reservation.checkin
  reservationToUpdate.checkout = reservation.checkout
  reservationToUpdate.ok = reservation.ok
}

exports.deleteReservationFromParking = (parkingId, reservationId) => {
  let reservationToDelete = reservations.find(reservation => reservation.id === reservationId)
  reservations.splice(reservations.indexOf(reservationToDelete), 1)
}