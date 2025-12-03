const express = require('express');
const zoneServices = require('../Servies/zoneServices');
const devicesServices = require('../Services/devicesServices');

const router = express.Router();
const service = new zoneServices();
const deviceService = new devicesServices(); // agregado

/**
 * @swagger
 * tags:
 *   - name: devices
 *     description: Lista de dispositivos registrados
 */

/**
 * @swagger
 * /devices:
 *   get:
 *     summary: Obtener todos los dispositivos
 *     tags: [devices]
 *     description: Retorna una lista de todos los dispositivos registrados
 *     responses:
 *       200:
 *         description: Lista de dispositivos obtenidas de forma exitosa
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   serialNumber:
 *                     type: string
 *                   model:
 *                     type: string
 *                   ownerId:
 *                     type: ObjectID => User
 *                   zoneId:
 *                     type: ObjectID => Zone
 *                   installedAt:
 *                     type: date
 *                   status:
 *                     type: enum
 *                   sensors:
 *                     type: ObjectID => Sensor
 */
router.get('/', (req, res) => {
  const device = service.getAll();
  res.json(device);
});

/**
 * @swagger
 * /devices/{id}:
 *   get:
 *     summary: Obtener dispositivo por ID
 *     tags: [devices]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Retorna el dispositivo asociado al ID
 *     responses:
 *       200:
 *         description: Dispositivo obtenido exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *                 properties:
 *                   serialNumber:
 *                     type: string
 *                   model:
 *                     type: string
 *                   ownerId:
 *                     type: ObjectID => User
 *                   zoneId:
 *                     type: ObjectID => Zone
 *                   installedAt:
 *                     type: date
 *                   status:
 *                     type: enum
 *                   sensors:
 *                     type: ObjectID => Sensor
 */
router.get('/:id', (req, res) => {
  const { id } = req.params;
  const device = service.getbyId(id);
  res.json(device);
});

// Crear nueva lectura
/**
 * @swagger
 * /devices:
 *   post:
 *     summary: Crea un nuevo dispositivo
 *     tags: [devices]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               serialNumber:
 *                 type: string
 *               model:
 *                 type: string
 *               ownerId:
 *                 type: ObjectID => User
 *               zoneId:
 *                 type: ObjectID => Zone
 *               installedAt:
 *                 type: date
 *               status:
 *                 type: enum
 *               sensors:
 *                 type: ObjectID => Sensor
 *     responses:
 *       '201':
 *         description: Dispositivo creado exitosamente
 */
router.post('/', (req, res) => {
  const body = req.body;

  // Aquí solo reemplazamos sensorId por el obtenido del servicio (sin validación)
  const sensor = sensorService.getbyId(body.sensorId);
  body.sensorId = sensor?.id;

  const new_device = service.create(body);
  res.status(201).json({
    message: "created",
    data: new_device
  });
});

/**
 * @swagger
 * /devices/{id}:
 *   patch:
 *     summary: Actualiza un dispositivo por ID
 *     tags: [devices]
 *     parameters: 
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID del dispositivo
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               serialNumber:
 *                 type: string
 *               model:
 *                 type: string
 *               ownerId:
 *                 type: ObjectID => User
 *               zoneId:
 *                 type: ObjectID => Zone
 *               installedAt:
 *                 type: date
 *               status:
 *                 type: enum
 *               sensors:
 *                 type: ObjectID => Sensor
 *     responses:
 *       '200':
 *         description: Dispositivo actualizado exitosamente
 */
router.patch('/:id', (req, res) => {
  const { id } = req.params;
  const body = req.body;

  // Igual que create: solo remplazamos, sin validar
  if (body.sensorId) {
    const sensor = sensorService.getbyId(body.sensorId);
    body.sensorId = sensor?.id;
  }

  const device = service.update(id, body);
  res.json(device);
});

/**
 * @swagger
 * /devices/{id}:
 *  delete: 
 *   summary: Elimina un dispositivo por ID
 *   tags: [devices]
 *   parameters:
 *     - in: path
 *       name: id
 *       required: true
 *       description: ID del dispositivo
 *       schema:
 *         type: string
 *   responses:
 *     200:
 *       description: Dispositivo Eliminado
 */
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  const respuesta = service.delete(id);
  res.json(respuesta);
});

module.exports = router;
