const settings = require('../config/settings');
const { formatPercentage } = require('../utils/formatters');

function calculateFreightPercentage(invoiceValue, freightValue) {
  const invoiceValueNum = Number(invoiceValue);
  const freightValueNum = Number(freightValue);
  
  if (invoiceValueNum <= 0) {
    throw new Error('Invoice value must be greater than zero.');
  }
  
  if (freightValueNum < 0) {
    throw new Error('Freight value cannot be negative.');
  }
  
  return freightValueNum / invoiceValueNum;
}

function evaluateFreight(invoiceValue, freightValue) {
  const invoiceValueNum = Number(invoiceValue);
  const freightValueNum = Number(freightValue);
  const percentage = calculateFreightPercentage(invoiceValueNum, freightValueNum);
  const exceedsLimit = percentage > settings.MAX_FREIGHT_PERCENTAGE;
  
  return {
    invoiceValue: invoiceValueNum,
    freightValue: freightValueNum,
    percentage: percentage,
    percentageDisplay: formatPercentage(percentage),
    exceedsLimit: exceedsLimit,
    message: exceedsLimit ? settings.WARNING_MESSAGE : settings.SUCCESS_MESSAGE
  };
}

module.exports = {
  calculateFreightPercentage,
  evaluateFreight
};