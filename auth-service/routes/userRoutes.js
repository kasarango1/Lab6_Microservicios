const express = require('express');
const router = express.Router();
const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

//Registro del usuario
router.post('/register', async (req, res) => {
    try {
        const { username, email, password } = req.body;
        const user = new User({ username, email, password });
        await user.save();
        res.status(200).json({ message: 'Usuario registrado con exito.'}); 
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

//Login de usuario
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if(!user) return res.status(404).json({ error: 'Usuario no encontrado' });

        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch) return res.status(401).json({ error: 'Contraseña incorrecta' });

        const token = jwt.sign(
            { userId: user._id, username: user.username},
            process.env.JWT_SECRET,
            { expiresIn: '1h'}
        );

        res.status(200).json({ token, username: user.username});
    } catch (error) {
      res.status(500).json({ error: error.message });  
    }
});

module.exports = router;