const parkingRepository = require('../repositories/parkingRepository')

exports.getParkings = () => {
  return parkingRepository.getParkings()
}

exports.getParking = (id) => {
  return parkingRepository.getParking(id)
}

exports.addParking = (parking) => {
  parkingRepository.addParking(parking)
}

exports.updateParking = (id, parking) => {
  parkingRepository.updateParking(id, parking)
}

exports.deleteParking = (id) => {
  parkingRepository.deleteParking(id)
}