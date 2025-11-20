const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/miembros.controller');

router.get('/familias', ctrl.getFamilias);     
router.get('/', ctrl.getMiembros);             
router.post('/', ctrl.crearMiembro);           
router.put('/:id', ctrl.editarMiembro);        
router.delete('/:id', ctrl.eliminarMiembro);   

module.exports = router;