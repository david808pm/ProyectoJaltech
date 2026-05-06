const express = require('express');
const cors = require('cors');
const path = require('path');
const invoiceRoutes = require('./src/routes/invoiceRoutes');
const settings = require('./src/config/settings');
const errorHandler = require('./src/middleware/errorHandler');
const logger = require('./src/utils/logger');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/api/invoices', invoiceRoutes);

// Error handling middleware
app.use(errorHandler);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

app.listen(settings.PORT, () => {
  logger.success(`Servidor ejecutándose en http://localhost:${settings.PORT}`);
  logger.info(`Directorio público: /public`);
  logger.info(`API disponible en: /api/invoices`);
  logger.info(`Ambiente: ${settings.NODE_ENV}`);
});