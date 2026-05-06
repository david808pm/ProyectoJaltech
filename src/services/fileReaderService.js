const xlsx = require('xlsx');

function normalizeColumnName(name) {
  // Convert to lowercase
  let normalized = name.toLowerCase();
  
  // Trim spaces
  normalized = normalized.replace(/^\s+|\s+$/g, '');
  
  // Remove accents
  normalized = normalized
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');
  
  // Replace spaces with underscores
  normalized = normalized.replace(/\s+/g, '_');
  
  // Remove special characters except underscores
  normalized = normalized.replace(/[^a-z0-9_]/g, '');
  
  // Collapse multiple underscores into one
  normalized = normalized.replace(/__+/g, '_');
  
  // Remove leading/trailing underscores
  normalized = normalized.replace(/^_+|_+$/g, '');
  
  return normalized;
}

function readFile(filePath) {
  try {
    const workbook = xlsx.readFile(filePath);
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];
    const data = xlsx.utils.sheet_to_json(sheet, { defval: '' });
    
    // Normalize keys
    const normalizedData = data.map(row => {
      const normalizedRow = {};
      
      for (const [key, value] of Object.entries(row)) {
        const normalizedKey = normalizeColumnName(key);
        normalizedRow[normalizedKey] = value;
      }
      
      return normalizedRow;
    });
    
    return normalizedData;
  } catch (error) {
    throw new Error('Failed to read file: ' + error.message);
  }
}

module.exports = {
  normalizeColumnName,
  readFile
};