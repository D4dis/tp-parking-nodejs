const parkings = require('../../parkings.json')

exports.getParkings = () => {
  return parkings
}

exports.getParking = (id) => {
  return parkings.find(parking => parking.id === id)
}

exports.addParking = (parking) => {
  parkings.push(parking)
}

exports.updateParking = (id, parking) => {
  let parkingToUpdate = parkings.find(parking => parking.id === id)
  parkingToUpdate.name = parking.name
  parkingToUpdate.city = parking.city
  parkingToUpdate.type = parking.type
}

exports.deleteParking = (id) => {
  let parkingToDelete = parkings.find(parking => parking.id === id)
  parkings.splice(parkings.indexOf(parkingToDelete), 1)
}