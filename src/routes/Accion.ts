import express from 'express';
import controller from '../controllers/Accion';
import { Schemas, ValidateJoi } from '../middleware/Joi';

const router = express.Router();

/**
 * @openapi
 * tags:
 *   - name: Acciones
 *     description: Endpoints CRUD de acciones
 * components:
 *   schemas:
 *     Accion:
 *       type: object
 *       properties:
 *         _id:
 *           type: string
 *           description: ObjectId de MongoDB
 *           example: "65f1c2a1b2c3d4e5f6789012"
 *         action:
 *           type: string
 *           example: "Crear usuario"
 *         targettype:
 *           type: string
 *           example: "Usuario"
 *         target:
 *           type: string
 *           description: ObjectId del usuario u organización
 *           example: "65f1c2a1b2c3d4e5f6789013"
 *
 *     AccionCreate:
 *       type: object
 *       required:
 *         - action
 *         - targettype
 *         - target
 *       properties:
 *         action:
 *           type: string
 *           example: "Crear usuario"
 *         targettype:
 *           type: string
 *           example: "Usuario"
 *         target:
 *           type: string
 *           description: ObjectId del usuario u organización (24 hex)
 *           example: "65f1c2a1b2c3d4e5f6789013"
 *
 *     AccionUpdate:
 *       type: object
 *       properties:
 *         action:
 *           type: string
 *           example: "Crear usuario"
 *         targettype:
 *           type: string
 *           example: "Usuario"
 *         target:
 *           type: string
 *           description: ObjectId del usuario u organización (24 hex)
 *           example: "65f1c2a1b2c3d4e5f6789013"
 */

/**
 * @openapi
 * /acciones:
 *   post:
 *     summary: Crear una nueva acción
 *     tags:
 *       - Acciones
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AccionCreate'
 *     responses:
 *       201:
 *         description: Acción creada exitosamente
 *       422:
 *         description: Error de validación
 */
router.post('/', ValidateJoi(Schemas.usuario.create), controller.createAccion);

/**
 * @openapi
 * /acciones/{accionId}:
 *   get:
 *     summary: Obtener una acción por su ID
 *     tags:
 *       - Acciones
 *     parameters:
 *       - in: path
 *         name: accionId
 *         required: true
 *         schema:
 *           type: string
 *         description: ObjectId de la acción (24 hex)
 *     responses:
 *       200:
 *         description: Acción encontrada
 *       404:
 *         description: Acción no encontrada
 */
router.get('/:accionId', controller.readAccion);

/**
 * @openapi
 * /acciones:
 *   get:
 *     summary: Obtener todas las acciones
 *     tags:
 *       - Acciones
 *     responses:
 *       200:
 *         description: Lista de acciones
 */
router.get('/', controller.readAll);

/**
 * @openapi
 * /acciones/{accionId}:
 *   put:
 *     summary: Actualizar una acción por su ID
 *     tags:
 *       - Acciones
 *     parameters:
 *       - in: path
 *         name: accionId
 *         required: true
 *         schema:
 *           type: string
 *         description: ObjectId de la acción (24 hex)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AccionUpdate'
 *     responses:
 *       201:
 *         description: Acción actualizada exitosamente
 *       404:
 *         description: Acción no encontrada
 *       422:
 *         description: Error de validación
 */
router.put('/:accionId', ValidateJoi(Schemas.accion.update), controller.updateAccion);

/**
 * @openapi
 * /acciones/{accionId}:
 *   delete:
 *     summary: Eliminar una acción por su ID
 *     tags:
 *       - Acciones
 *     parameters:
 *       - in: path
 *         name: accionId
 *         required: true
 *         schema:
 *           type: string
 *         description: ObjectId de la acción (24 hex)
 *     responses:
 *       200:
 *         description: Acción eliminada exitosamente
 *       404:
 *         description: Acción no encontrada
 */
router.delete('/:accionId', controller.deleteAccion);

export default router;
