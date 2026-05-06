// Middleware de manejo de errores global
function errorHandler(err, req, res, next) {
  console.error(`❌ Error: ${err.message}`);
  
  // Errores de multer
  if (err.name === 'MulterError') {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ 
        error: 'El archivo es demasiado grande. Máximo 10MB.' 
      });
    }
    if (err.code === 'LIMIT_FILE_COUNT') {
      return res.status(400).json({ 
        error: 'Solo se permite un archivo por vez.' 
      });
    }
  }

  // Errores de validación
  if (err.message.includes('validation')) {
    return res.status(400).json({ error: err.message });
  }

  // Errores no controlados
  res.status(500).json({ 
    error: 'Error interno del servidor',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
}

module.exports = errorHandler;
