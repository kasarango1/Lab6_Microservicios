const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const orderRoutes = require('./routes/orderRoutes');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/orders', orderRoutes);

//Conexion a MongoDB
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(()=> console.log('MongoDB conectada - order-service'))
.catch((err) => console.log('Error de conexion:', err));

const PORT = process.env.PORT || 4002;
app.listen(PORT, () => console.log(`order-service escuchando en el puerto ${PORT}`));