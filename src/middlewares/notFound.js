module.exports = (req, res, next) => {
  res.status(404).json({ error: true, message: `La route ${req.originalUrl} n'existe pas` });
}