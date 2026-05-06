const { calculateFreightPercentage, evaluateFreight } = require('../src/services/freightService');

describe('Freight Service', () => {
  describe('calculateFreightPercentage', () => {
    test('calculates correct percentage', () => {
      const percentage = calculateFreightPercentage(100, 10);
      expect(percentage).toBe(0.1);
    });

    test('throws error for zero invoice value', () => {
      expect(() => {
        calculateFreightPercentage(0, 10);
      }).toThrow('Invoice value must be greater than zero.');
    });

    test('throws error for negative freight', () => {
      expect(() => {
        calculateFreightPercentage(100, -10);
      }).toThrow('Freight value cannot be negative.');
    });

    test('handles large numbers', () => {
      const percentage = calculateFreightPercentage(1000000, 150000);
      expect(percentage).toBe(0.15);
    });
  });

  describe('evaluateFreight', () => {
    test('returns object with correct structure', () => {
      const result = evaluateFreight(100, 10);
      expect(result).toHaveProperty('invoiceValue');
      expect(result).toHaveProperty('freightValue');
      expect(result).toHaveProperty('percentage');
      expect(result).toHaveProperty('percentageDisplay');
      expect(result).toHaveProperty('exceedsLimit');
      expect(result).toHaveProperty('message');
    });

    test('detects when freight exceeds 10%', () => {
      const result = evaluateFreight(100, 15);
      expect(result.exceedsLimit).toBe(true);
      expect(result.message).toContain('Warning');
    });

    test('detects when freight is within limit', () => {
      const result = evaluateFreight(100, 5);
      expect(result.exceedsLimit).toBe(false);
      expect(result.message).toContain('within');
    });

    test('formats percentage correctly', () => {
      const result = evaluateFreight(100, 10);
      expect(result.percentageDisplay).toBe('10.00%');
    });
  });
});
