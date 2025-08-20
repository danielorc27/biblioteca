const Book = require('../models/Book');

// Obtener todos los libros (PÚBLICO)
const getAllBooks = async (req, res) => {
  try {
    const books = await Book.findAll();
    
    res.json({
      success: true,
      count: books.length,
      data: books
    });

  } catch (error) {
    console.error('Error obteniendo libros:', error);
    res.status(500).json({
      success: false,
      message: 'Error obteniendo libros'
    });
  }
};

// Obtener un libro por ID (PÚBLICO)
const getBookById = async (req, res) => {
  try {
    const { id } = req.params;
    const book = await Book.findByPk(id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Libro no encontrado'
      });
    }

    res.json({
      success: true,
      data: book
    });

  } catch (error) {
    console.error('Error obteniendo libro:', error);
    res.status(500).json({
      success: false,
      message: 'Error obteniendo libro'
    });
  }
};

// Crear un nuevo libro (PROTEGIDO - requiere autenticación)
const createBook = async (req, res) => {
  try {
    const { title, author, publicationYear, status } = req.body;

    // Validación básica
    if (!title || !author || !publicationYear) {
      return res.status(400).json({
        success: false,
        message: 'Title, author y publicationYear son requeridos'
      });
    }

    const newBook = await Book.create({
      title,
      author,
      publicationYear,
      status: status || 'disponible' 
    });

    res.status(201).json({
      success: true,
      message: 'Libro creado exitosamente',
      data: newBook
    });

  } catch (error) {
    console.error('Error creando libro:', error);
    
    if (error.name === 'SequelizeValidationError') {
      return res.status(400).json({
        success: false,
        message: 'Datos de libro inválidos',
        errors: error.errors.map(e => e.message)
      });
    }

    res.status(500).json({
      success: false,
      message: 'Error creando libro'
    });
  }
};

// Actualizar un libro (PROTEGIDO)
const updateBook = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, author, publicationYear, status } = req.body;

    const book = await Book.findByPk(id);
    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Libro no encontrado'
      });
    }

    await book.update({
      title: title || book.title,
      author: author || book.author,
      publicationYear: publicationYear || book.publicationYear,
      status: status || book.status
    });

    res.json({
      success: true,
      message: 'Libro actualizado exitosamente',
      data: book
    });

  } catch (error) {
    console.error('Error actualizando libro:', error);
    res.status(500).json({
      success: false,
      message: 'Error actualizando libro'
    });
  }
};

// Eliminar un libro (PROTEGIDO)
const deleteBook = async (req, res) => {
  try {
    const { id } = req.params;
    const book = await Book.findByPk(id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Libro no encontrado'
      });
    }

    await book.destroy();
    res.json({
      success: true,
      message: 'Libro eliminado exitosamente'
    });

  } catch (error) {
    console.error('Error eliminando libro:', error);
    res.status(500).json({
      success: false,
      message: 'Error eliminando libro'
    });
  }
};

module.exports = {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook
};