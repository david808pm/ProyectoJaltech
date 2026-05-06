const { validateFile, validateRows } = require('../src/validators/invoiceValidator');

describe('Invoice Validator', () => {
  describe('validateFile', () => {
    test('rejects empty data', () => {
      const result = validateFile([]);
      expect(result.isValid).toBe(false);
      expect(result.errors.length).toBeGreaterThan(0);
    });

    test('rejects missing required columns', () => {
      const data = [
        {
          numero_factura: 'FAC-001',
          valor_factura: 1000
        }
      ];
      const result = validateFile(data);
      expect(result.isValid).toBe(false);
      expect(result.errors[0]).toContain('Missing required columns');
    });

    test('accepts valid data', () => {
      const data = [
        {
          numero_factura: 'FAC-001',
          valor_factura: 1000,
          ciudad_destino: 'Bogotá'
        }
      ];
      const result = validateFile(data);
      expect(result.isValid).toBe(true);
      expect(result.errors.length).toBe(0);
    });
  });

  describe('validateRows', () => {
    test('rejects empty invoice number', () => {
      const data = [
        {
          numero_factura: '',
          valor_factura: 1000,
          ciudad_destino: 'Bogotá'
        }
      ];
      const result = validateRows(data);
      expect(result.isValid).toBe(false);
      expect(result.errors[0]).toContain('Number invoice is required');
    });

    test('rejects invalid invoice value', () => {
      const data = [
        {
          numero_factura: 'FAC-001',
          valor_factura: 'invalid',
          ciudad_destino: 'Bogotá'
        }
      ];
      const result = validateRows(data);
      expect(result.isValid).toBe(false);
      expect(result.errors[0]).toContain('positive number');
    });

    test('rejects zero or negative invoice value', () => {
      const data = [
        {
          numero_factura: 'FAC-001',
          valor_factura: 0,
          ciudad_destino: 'Bogotá'
        }
      ];
      const result = validateRows(data);
      expect(result.isValid).toBe(false);
    });

    test('rejects empty city', () => {
      const data = [
        {
          numero_factura: 'FAC-001',
          valor_factura: 1000,
          ciudad_destino: ''
        }
      ];
      const result = validateRows(data);
      expect(result.isValid).toBe(false);
      expect(result.errors[0]).toContain('Destination city is required');
    });

    test('accepts valid row', () => {
      const data = [
        {
          numero_factura: 'FAC-001',
          valor_factura: 1000,
          ciudad_destino: 'Bogotá'
        }
      ];
      const result = validateRows(data);
      expect(result.isValid).toBe(true);
      expect(result.errors.length).toBe(0);
    });
  });
});
