const express = require('express');
const readingsServices = require('../Services/readingServices');
const sensorsServices = require('../Services/sensorServices');

const router = express.Router();
const service = new readingsServices();
const sensorService = new sensorsServices(); // agregado

/**
 * @swagger
 * tags:
 *   - name: readings
 *     description: Lecturas registradas por sensores
 */

/**
 * @swagger
 * /readings:
 *   get:
 *     summary: Obtener todas las lecturas
 *     tags: [readings]
 *     description: Retorna una lista de todas las lecturas disponibles
 *     responses:
 *       200:
 *         description: Lista de lecturas obtenida exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   sensorId:
 *                     type: number
 *                   time:
 *                     type: string
 *                   value:
 *                     type: number
 */
router.get('/', (req, res) => {
  const readings = service.getAll();
  res.json(readings);
});

/**
 * @swagger
 * /readings/{id}:
 *   get:
 *     summary: Obtener lectura por ID
 *     tags: [readings]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Retorna la lectura asociada al ID
 *     responses:
 *       200:
 *         description: Lectura obtenida exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 sensorId:
 *                   type: number
 *                 time:
 *                   type: string
 *                 value:
 *                   type: number
 */
router.get('/:id', (req, res) => {
  const { id } = req.params;
  const reading = service.getbyId(id);
  res.json(reading);
});

// Crear nueva lectura
/**
 * @swagger
 * /readings:
 *   post:
 *     summary: Crea una nueva lectura
 *     tags: [readings]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               sensorId:
 *                 type: number
 *               time:
 *                 type: string
 *               value:
 *                 type: number
 *     responses:
 *       '201':
 *         description: Lectura creada exitosamente
 */
router.post('/', (req, res) => {
  const body = req.body;

  // Aquí solo reemplazamos sensorId por el obtenido del servicio (sin validación)
  const sensor = sensorService.getbyId(body.sensor);
  body.sensorId = sensor?.id;

  const new_reading = service.create(body);
  res.status(201).json({
    message: "created",
    data: new_reading
  });
});

/**
 * @swagger
 * /readings/{id}:
 *   patch:
 *     summary: Actualiza una lectura por ID
 *     tags: [readings]
 *     parameters: 
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID de la lectura
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               sensorId:
 *                 type: number
 *               time:
 *                 type: string
 *               value:
 *                 type: number
 *     responses:
 *       '200':
 *         description: Lectura actualizada exitosamente
 */
router.patch('/:id', (req, res) => {
const { sensor: id } = req.body;

const sensor = sensorService.getbyId(id);
if (!sensor) {
  return res.status(404).json({ error: "Sensor no encontrado" });
}

req.body.sensorId = sensor.id;

const new_reading = service.create(req.body);
res.status(201).json({
  message: "created",
  data: new_reading
});

});

/**
 * @swagger
 * /readings/{id}:
 *  delete: 
 *   summary: Elimina una lectura por ID
 *   tags: [readings]
 *   parameters:
 *     - in: path
 *       name: id
 *       required: true
 *       description: ID de la lectura
 *       schema:
 *         type: string
 *   responses:
 *     200:
 *       description: Lectura Eliminada
 */
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  const respuesta = service.delete(id);
  res.json(respuesta);
});

module.exports = router;
