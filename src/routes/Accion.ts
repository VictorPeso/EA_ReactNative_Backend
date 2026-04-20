import express from 'express';
import controller from '../controllers/Accion';
import { Schemas, ValidateJoi } from '../middleware/Joi';

const router = express.Router();

router.post('/', ValidateJoi(Schemas.usuario.create), controller.createAccion);

router.get('/:accionId', controller.readAccion);

router.get('/', controller.readAll);

router.put('/:accionId', ValidateJoi(Schemas.accion.update), controller.updateAccion);

router.delete('/:accionId', controller.deleteAccion);

export default router;
