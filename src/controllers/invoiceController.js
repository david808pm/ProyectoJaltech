const { readFile } = require('../services/fileReaderService');
const { validateFile } = require('../validators/invoiceValidator');
const { evaluateFreight } = require('../services/freightService');
const { formatCurrency } = require('../utils/formatters');
let invoicesInMemory = [];

exports.uploadInvoices = function (req, res) {
  if (!req.file) {
    return res.status(400).json({ error: 'No file was uploaded.' });
  }

  try {
    const data = readFile(req.file.path);
    const result = validateFile(data);

    if (!result.isValid) {
      return res.status(400).json({ errors: result.errors });
    }

    invoicesInMemory = data.map((invoice, index) => ({
      ...invoice,
      id: index
    }));

    const mappedInvoices = invoicesInMemory.map((invoice, index) => ({
      id: index,
      ...invoice
    }));

    return res.json({
      message: 'File uploaded successfully.',
      invoices: mappedInvoices
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

exports.getInvoices = function (req, res) {
  return res.json({ invoices: invoicesInMemory });
};

exports.calculateFreight = function (req, res) {
  const { invoiceId, freightValue } = req.body;

  if (invoiceId == null) {
    return res.status(400).json({ error: 'You must select an invoice.' });
  }

  if (freightValue == null || freightValue === '') {
    return res.status(400).json({ error: 'Enter the freight value.' });
  }

  const invoice = invoicesInMemory[invoiceId];
  if (!invoice) {
    return res.status(404).json({ error: 'Invoice not found.' });
  }

  try {
    const result = evaluateFreight(invoice.valor_factura, freightValue);
    result.invoiceValueFormatted = formatCurrency(result.invoiceValue);
    result.freightValueFormatted = formatCurrency(result.freightValue);
    
    return res.json(result);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
};