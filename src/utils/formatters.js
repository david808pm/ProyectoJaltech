// Format currency values
function formatCurrency(value) {
  const numValue = Number(value);
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0
  }).format(numValue);
}

// Format percentage values
function formatPercentage(value) {
  const numValue = Number(value);
  return `${(numValue * 100).toFixed(2)}%`;
}

module.exports = {
  formatCurrency,
  formatPercentage
};
