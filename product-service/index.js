const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const productRoutes = require('./routes/productRoutes');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/products', productRoutes);

//Conexion a MongoDB
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(()=> console.log('MongoDB conectada - product-service'))
.catch((err) => console.log('Error de conexion:', err));

const PORT = process.env.PORT || 4001;
app.listen(PORT, () => console.log(`product-service escuchando en el puert ${PORT}`));