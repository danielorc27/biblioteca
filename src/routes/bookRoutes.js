const express = require('express');
const router = express.Router();
const {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook
} = require('../controllers/bookController');
const authenticateToken = require('../middleware/auth'); // Middleware de autenticación

/**
 * @swagger
 * components:
 *   schemas:
 *     Book:
 *       type: object
 *       required:
 *         - title
 *         - author
 *         - publicationYear
 *       properties:
 *         id:
 *           type: integer
 *           description: ID auto-generado del libro
 *         title:
 *           type: string
 *           description: Título del libro
 *         author:
 *           type: string
 *           description: Autor del libro
 *         publicationYear:
 *           type: integer
 *           description: Año de publicación
 *         status:
 *           type: string
 *           enum: [disponible, reservado]
 *           description: Estado del libro
 *           default: disponible
 */

/**
 * @swagger
 * /api/books:
 *   get:
 *     summary: Obtener todos los libros
 *     tags: [Libros]
 *     responses:
 *       200:
 *         description: Lista de libros
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Book'
 */
router.get('/', getAllBooks);

/**
 * @swagger
 * /api/books/{id}:
 *   get:
 *     summary: Obtener un libro por ID
 *     tags: [Libros]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del libro
 *     responses:
 *       200:
 *         description: Libro encontrado
 *       404:
 *         description: Libro no encontrado
 */
router.get('/:id', getBookById);

/**
 * @swagger
 * /api/books:
 *   post:
 *     summary: Crear un nuevo libro (Requiere autenticación)
 *     tags: [Libros]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Book'
 *     responses:
 *       201:
 *         description: Libro creado exitosamente
 *       401:
 *         description: No autorizado - Token requerido
 */
router.post('/', authenticateToken, createBook); // ← PROTEGIDA

/**
 * @swagger
 * /api/books/{id}:
 *   put:
 *     summary: Actualizar un libro (Requiere autenticación)
 *     tags: [Libros]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del libro a actualizar
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Book'
 *     responses:
 *       200:
 *         description: Libro actualizado
 *       401:
 *         description: No autorizado
 *       404:
 *         description: Libro no encontrado
 */
router.put('/:id', authenticateToken, updateBook); // ← PROTEGIDA

/**
 * @swagger
 * /api/books/{id}:
 *   delete:
 *     summary: Eliminar un libro (Requiere autenticación)
 *     tags: [Libros]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del libro a eliminar
 *     responses:
 *       200:
 *         description: Libro eliminado
 *       401:
 *         description: No autorizado
 *       404:
 *         description: Libro no encontrado
 */
router.delete('/:id', authenticateToken, deleteBook); // ← PROTEGIDA

module.exports = router;