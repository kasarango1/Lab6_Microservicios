const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const notifyRoutes = require('./routes/notificationRoutes');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/notifications', notifyRoutes);

const PORT = process.env.PORT || 4003;
app.listen(PORT, () => console.log(`notification-service escuchando en el puerto ${PORT}`));