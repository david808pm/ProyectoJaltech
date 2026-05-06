const { REQUIRED_COLUMNS } = require('../config/settings');

function validateNotEmpty(data) {
  if (!Array.isArray(data) || data.length === 0) {
    return { isValid: false, errors: ['The file is empty or does not contain valid data.'] };
  }
  return { isValid: true, errors: [] };
}

function validateColumns(data) {
  const firstRow = data[0];
  const missingColumns = REQUIRED_COLUMNS.filter(column => !Object.keys(firstRow).includes(column));
  
  if (missingColumns.length > 0) {
    return { isValid: false, errors: ['Missing required columns: ' + missingColumns.join(', ')] };
  }
  return { isValid: true, errors: [] };
}

function validateRows(data) {
  const errors = [];
  
  data.forEach((row, index) => {
    const rowNum = index + 2;
    
    if (!row.numero_factura || row.numero_factura.trim() === '') {
      errors.push(`Row ${rowNum}: Number invoice is required.`);
    }
    
    if (!row.valor_factura || row.valor_factura.trim() === '') {
      errors.push(`Row ${rowNum}: Invoice value is required.`);
    }
    
    const invoiceValue = Number(row.valor_factura);
    if (isNaN(invoiceValue) || invoiceValue <= 0) {
      errors.push(`Row ${rowNum}: Invoice value must be a positive number.`);
    }
    
    if (!row.ciudad_destino || row.ciudad_destino.trim() === '') {
      errors.push(`Row ${rowNum}: Destination city is required.`);
    }
  });
  
  return { isValid: errors.length === 0, errors };
}

function validateFile(data) {
  const { isValid: notEmpty, errors: notEmptyErrors } = validateNotEmpty(data);
  
  if (!notEmpty) {
    return { isValid: false, errors: notEmptyErrors };
  }
  
  const { isValid: hasColumns, errors: columnErrors } = validateColumns(data);
  
  if (!hasColumns) {
    return { isValid: false, errors: columnErrors };
  }
  
  const { isValid: hasRows, errors: rowErrors } = validateRows(data);
  
  return { isValid: hasRows, errors: rowErrors };
}

module.exports = {
  validateNotEmpty,
  validateColumns,
  validateRows,
  validateFile
};