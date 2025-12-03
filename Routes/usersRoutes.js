const express = require('express');
const usersServices = require('../Services/usersServices');

const router = express.Router();
const service = new usersServices();

/**
 * @swagger
 * tags:
 *   - name: users
 *     description: Usuarios del sistema
 */

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Obtener todos los usuarios
 *     tags: [users]
 *     description: Retorna una lista de todos los usuarios disponibles
 *     responses:
 *       200:
 *         description: Lista de usuarios obtenida exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   name:
 *                     type: string
 *                   email:
 *                     type: string
 *                   password:
 *                     type: string
 *                   role:
 *                     type: string
 */
router.get('/', (req, res) => {
  const users = service.getAll();
  res.json(users);
});

/**
 * @swagger
 * /users/{id}:
 *   get:
 *     summary: Obtener usuarios por ID
 *     tags: [users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Retorna una lista de todos los usuarios disponibles asociados al ID
 *     responses:
 *       200:
 *         description: Lista de usuarios obtenida exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   name:
 *                     type: string
 *                   email:
 *                     type: string
 *                   password:
 *                     type: string
 *                   role:
 *                     type: string
 */
router.get('/:id', (req, res) => {
  const { id } = req.params;
  const user = service.getbyId(id);
  res.json(user);
});

//Crear un nuevo usuario
/**
 * @swagger
 * /users:
 *   post:
 *     summary: Crea un nuevo usuario
 *     tags: [users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                type: string
 *               email:
 *                type: string
 *               password:
 *                type: string
 *               role: 
 *                type: string
 *     responses:
 *       '201':
 *         description: Usuario creado exitosamente
 */
router.post('/', (req, res) =>{ //Para crear se usa el .post
  const body = req.body; //Esta parte lo que hace es pedir al usuario los datos para el nuevo objeto
  const new_user = service.create(body);
  res.status(201). json({
    message: "created",
    data: new_user
  });
});

//Modificar datos de una cosa
/**
 * @swagger
 * /users/{id}:
 *   patch:
 *     summary: Actualiza un usuario por ID
 *     tags: [users]
 *     parameters: 
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID del usuario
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
 *                type: string
 *               email:
 *                type: string
 *               password:
 *                type: string
 *               role:
 *                type: string
 *     responses:
 *       '200':
 *         description: Usuario actualizado exitosamente
 */
router.patch('/:id', (req, res) =>{
  const {id} = req.params;
  const body = req.body;
  const user = service.update(id, body);
  res.json(user)
});

/**
 * @swagger
 * /users/{id}:
 *  delete: 
 *   summary: Elimina un usuario por ID
 *   tags: [users]
 *   parameters:
 *     - in: path
 *       name: id
 *       required: true
 *       description: ID del usuario
 *       schema:
 *         type: string
 *   responses:
 *     200:
 *       description: Usuario Eliminado
 */
router.delete("/:id", (req, res) =>{
  const {id} = req.params;
  const respuesta = service.delete(id);
  res.json(respuesta)
});

module.exports = router;