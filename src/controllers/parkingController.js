const parkingService = require('../services/parkingService')

exports.getParkings = (req, res) => {
  res.status(200).json(parkingService.getParkings())
}

exports.getParking = (req, res) => {
  const id = parseInt(req.params.id)
  res.status(200).json(parkingService.getParking(id))
}

exports.addParking = (req, res) => {
  const parking = req.body
  parkingService.addParking(parking)
  res.status(200).json(parkingService.getParkings())
}

exports.updateParking = (req, res) => {
  const id = parseInt(req.params.id)
  const parking = req.body
  parkingService.updateParking(id, parking)
  res.status(200).json(parkingService.getParkings())
}

exports.deleteParking = (req, res) => {
  const id = parseInt(req.params.id)
  parkingService.deleteParking(id)
  res.status(200).json(parkingService.getParkings())
}