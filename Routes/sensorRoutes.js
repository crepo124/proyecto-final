const express = require('express');
const sensorServices = require('../Services/sensorServices');

const router = express.Router();
const service = new sensorServices();

/** 
 * @swagger
 * tags:
 *   - name: sensors
 *     description: Operaciones relacionadas con sensores
 *
 * 
 */

/**
 * @swagger
 * /sensors:
 *   get:
 *     summary: Obtiene una lista de sensores
 *     tags: [sensors]
 *     description: Devuelve una lista de todos los sensores disponibles.
 *     responses:
 *       '200':
 *         description: Lista de sensores
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   type:
 *                     type: string
 *                   unit:
 *                     type: string
 *                   model:
 *                     type: string
 *                   location:
 *                     type: string
 *                   isActive:
 *                     type: boolean
 *
 */
router.get('/', (req, res) => {
  const sensors = service.getAll();
  res.json(sensors);
});

/**
 * @swagger
 * /sensors/{id}:
 *   get:
 *     summary: Obtener sensor por ID
 *     tags: [sensors]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del sensor los devuelve
 *     responses:
 *       200:
 *         description: Sensor encontrado exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   type:
 *                     type: string
 *                   unit:
 *                     type: string
 *                   model:
 *                     type: string
 *                   location:
 *                     type: string
 *                   isActive:
 *                     type: boolean
 */
router.get('/:id', (req, res) => {
  const { id } = req.params;
  const sensor = service.getbyId(id);
  if (!sensor) {
    return res.status(404).json({ error: 'Sensor no encontrado' });
  }
  res.json(sensor);
});

/**
 * @swagger
 * /sensors:
 *   post:
 *     summary: Crea un nuevo sensor
 *     tags: [sensors]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               type:
 *                 type: string
 *               unit:
 *                 type: string
 *               model:
 *                 type: string
 *               location:
 *                 type: string
 *               isActive:
 *                 type: boolean
 *     responses:
 *       201:
 *         description: Sensor creado
 */
router.post('/', (req, res) => {
  const body = req.body;
  if (!body || !body.type || !body.unit) {
    return res.status(400).json({ error: 'Los campos "type" y "unit" son requeridos' });
  }
  const newSensor = service.create(body);
  res.status(201).json({ message: 'created', data: newSensor });
});

/**
 * @swagger
 * /sensors/{id}:
 *   patch:
 *     summary: Actualiza un sensor por ID
 *     tags: [sensors]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del sensor
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               type:
 *                 type: string
 *               unit:
 *                 type: string
 *               model:
 *                 type: string
 *               location:
 *                 type: string
 *               isActive:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Sensor actualizado
 */
router.patch('/:id', (req, res) => {
  const { id } = req.params;
  const changes = req.body;
  const existing = service.getbyId(id);
  if (!existing) {
    return res.status(404).json({ error: 'Sensor no encontrado' });
  }
  const updated = service.update(id, changes);
  res.json(updated);
});

/**
 * @swagger
 * /sensors/{id}:
 *   delete:
 *     summary: Elimina un sensor por ID
 *     tags: [sensors]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del sensor
 *     responses:
 *       200:
 *         description: Sensor eliminado
 */
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  const existing = service.getbyId(id);
  if (!existing) {
    return res.status(404).json({ error: 'Sensor no encontrado' });
  }
  const result = service.delete(id);
  res.json(result);
});

module.exports = router;