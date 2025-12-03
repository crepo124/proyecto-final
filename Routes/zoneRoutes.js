const express = require('express');
const zoneServices = require('../Services/zoneServices');

const router = express.Router();
const service = new zoneServices();

/**
 * @swagger
 * tags:
 *   - name: zones
 *     description: Operaciones relacionadas con zonas
  */
 
/**
 * @swagger
 * /zones:
 *   get:
 *     tags: [zones]
 *     summary: Obtiene una lista de zonas
 *     responses:
 *       200:
 *         description: Lista de zonas
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   name:
 *                     type: string
 *                   description:
 *                     type: string
 *                   isActive:
 *                     type: boolean
 *
  */
router.get('/', (req, res) => {
  const zones = service.getAll();
  res.json(zones);
});

/**
 * @swagger
 * /zones/{id}:
 *   get:
 *     summary: Obtener zona por ID
 *     tags: [zones]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la zona
 *     responses:
 *       200:
 *         description: Zona encontrada
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                  name:
 *                    type: string
 *                  email:
 *                    type: string
 *                  isActive:
 *                    type: boolean
 */
router.get('/:id', (req, res) => {
  const { id } = req.params;
  const zone = service.getbyId(id);
  if (!zone) {
    return res.status(404).json({ error: 'Zona no encontrada' });
  }
  res.json(zone);
});

/**
 * @swagger
 * /zones:
 *   post:
 *     summary: Crea una nueva zona
 *     tags: [zones]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               isActive:
 *                 type: boolean
 *     responses:
 *       201:
 *         description: Zona creada
 */
router.post('/', (req, res) => {
  const body = req.body;
  if (!body || !body.name) {
    return res.status(400).json({ error: 'El campo "name" es requerido' });
  }
  const newZone = service.create(body);
  res.status(201).json({ message: 'created', data: newZone });
});

/**
 * @swagger
 * /zones/{id}:
 *   patch:
 *     summary: Actualiza una zona por ID
 *     tags: [zones]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               isActive:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Zona actualizada
 */
router.patch('/:id', (req, res) => {
  const { id } = req.params;
  const changes = req.body;
  const existing = service.getbyId(id);
  if (!existing) {
    return res.status(404).json({ error: 'Zona no encontrada' });
  }
  const updated = service.update(id, changes);
  res.json(updated);
});

/**
 * @swagger
 * /zones/{id}:
 *   delete:
 *     summary: Elimina una zona por ID
 *     tags: [zones]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Zona eliminada
 */
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  const existing = service.getbyId(id);
  if (!existing) {
    return res.status(404).json({ error: 'Zona no encontrada' });
  }
  const result = service.delete(id);
  res.json(result);
});

module.exports = router;
