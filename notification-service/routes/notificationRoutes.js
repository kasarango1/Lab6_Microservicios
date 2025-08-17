const express = require('express');
const router = express.Router();

// simular una notificación
router.post('/order', (req, res) => {
    const { userId, username, total } = req.body;
    console.log(`Notificación: Usuario ${username} (${userId}) hizo un pedido de $${total}.`);
    res.json({ message: 'Notificación enviada (simulada)' });
});

module.exports = router;