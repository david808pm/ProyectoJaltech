module.exports = {
  PORT: process.env.PORT || 3000,
  NODE_ENV: process.env.NODE_ENV || 'development',
  MAX_FREIGHT_PERCENTAGE: 0.10,
  REQUIRED_COLUMNS: ['numero_factura', 'valor_factura', 'ciudad_destino'],
  ALLOWED_EXTENSIONS: ['xlsx', 'csv'],
  MAX_FILE_SIZE: 10 * 1024 * 1024, // 10MB
  WARNING_MESSAGE: 'Advertencia: El costo del flete supera el 10% del valor de la factura.',
  SUCCESS_MESSAGE: 'El costo del flete está dentro del rango permitido.'
};