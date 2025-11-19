const parkingRoute = require('./routes/parkingRoute')
const reservationRoute = require('./routes/reservationRoute')
const corsMiddleware = require('./middlewares/cors')
const notFoundMiddleware = require('./middlewares/notFound')

const express = require("express");
const app = express();


//Middleware
app.use(express.json())

app.use(corsMiddleware);

app.use('/api', parkingRoute)
app.use('/api', reservationRoute)

app.use(notFoundMiddleware);

app.listen(3000, () => {
  console.log("Serveur à l'écoute !")
});