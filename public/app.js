const API_URL = '/api/invoices';

let currentInvoices = [];

// DOM Elements
const fileInput = document.getElementById('fileInput');
const btnUpload = document.getElementById('btnUpload');
const uploadMessage = document.getElementById('uploadMessage');
const sectionSelect = document.getElementById('section-select');
const invoiceSelect = document.getElementById('invoiceSelect');
const invoiceDetails = document.getElementById('invoiceDetails');
const sectionCalculate = document.getElementById('section-calculate');
const freightInput = document.getElementById('freightInput');
const btnCalculate = document.getElementById('btnCalculate');
const calculateMessage = document.getElementById('calculateMessage');
const sectionResult = document.getElementById('section-result');
const resultContent = document.getElementById('resultContent');

// ========== UPLOAD FILE ==========
btnUpload.addEventListener('click', uploadFile);

async function uploadFile() {
  const file = fileInput.files[0];
  
  if (!file) {
    showMessage(uploadMessage, 'Por favor selecciona un archivo', 'error');
    return;
  }

  const formData = new FormData();
  formData.append('file', file);

  try {
    uploadMessage.textContent = 'Subiendo...';
    uploadMessage.className = 'message';

    const response = await fetch(`${API_URL}/upload`, {
      method: 'POST',
      body: formData
    });

    const data = await response.json();

    if (!response.ok) {
      const errorMsg = data.errors?.join(', ') || data.error || 'Error al subir';
      showMessage(uploadMessage, errorMsg, 'error');
      return;
    }

    currentInvoices = data.invoices;
    showMessage(uploadMessage, '✅ Archivo subido exitosamente', 'success');

    // Show next section
    populateInvoiceSelect();
    sectionSelect.classList.remove('hidden');
  } catch (error) {
    showMessage(uploadMessage, error.message, 'error');
  }
}

// ========== SELECT INVOICE ==========
invoiceSelect.addEventListener('change', showInvoiceDetails);

function populateInvoiceSelect() {
  invoiceSelect.innerHTML = '<option value="">-- Selecciona una factura --</option>';
  
  currentInvoices.forEach(invoice => {
    const option = document.createElement('option');
    option.value = invoice.id;
    option.textContent = `Factura: ${invoice.numero_factura} - $${parseFloat(invoice.valor_factura).toLocaleString('es-CO', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
    invoiceSelect.appendChild(option);
  });
}

function showInvoiceDetails() {
  const selectedId = invoiceSelect.value;
  
  if (!selectedId) {
    invoiceDetails.classList.add('hidden');
    sectionCalculate.classList.add('hidden');
    return;
  }

  const invoice = currentInvoices[selectedId];
  
  invoiceDetails.innerHTML = `
    <div class="detail-row">
      <span><strong>No. Factura:</strong> ${invoice.numero_factura}</span>
    </div>
    <div class="detail-row">
      <span><strong>Valor:</strong> $${parseFloat(invoice.valor_factura).toLocaleString('es-CO', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}</span>
    </div>
    <div class="detail-row">
      <span><strong>Ciudad Destino:</strong> ${invoice.ciudad_destino}</span>
    </div>
  `;
  
  invoiceDetails.classList.remove('hidden');
  sectionCalculate.classList.remove('hidden');
  freightInput.value = '';
  calculateMessage.textContent = '';
  sectionResult.classList.add('hidden');
}

// ========== CALCULATE FREIGHT ==========
btnCalculate.addEventListener('click', calculateFreight);

async function calculateFreight() {
  const selectedId = invoiceSelect.value;
  
  if (!selectedId) {
    showMessage(calculateMessage, 'Por favor selecciona una factura', 'error');
    return;
  }

  const freightValue = freightInput.value;
  
  if (!freightValue || freightValue === '') {
    showMessage(calculateMessage, 'Por favor ingresa el valor del flete', 'error');
    return;
  }

  if (isNaN(freightValue) || freightValue < 0) {
    showMessage(calculateMessage, 'El valor del flete debe ser un número positivo', 'error');
    return;
  }

  try {
    const response = await fetch(`${API_URL}/calculate-freight`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        invoiceId: selectedId,
        freightValue: parseFloat(freightValue)
      })
    });

    const data = await response.json();

    if (!response.ok) {
      showMessage(calculateMessage, data.error, 'error');
      return;
    }

    displayResult(data);
  } catch (error) {
    showMessage(calculateMessage, error.message, 'error');
  }
}

function displayResult(result) {
  const warningClass = result.exceedsLimit ? 'warning' : 'success';
  const warningIcon = result.exceedsLimit ? '⚠️' : '✅';

  resultContent.innerHTML = `
    <div class="result-summary ${warningClass}">
      <div style="font-size: 1.2em; margin-bottom: 15px;">
        ${warningIcon} ${result.message}
      </div>
      
      <div class="result-row">
        <span><strong>Valor de la Factura:</strong></span>
        <span>${result.invoiceValueFormatted}</span>
      </div>
      
      <div class="result-row">
        <span><strong>Valor del Flete:</strong></span>
        <span>${result.freightValueFormatted}</span>
      </div>
      
      <div class="result-row highlight">
        <span><strong>Porcentaje del Flete:</strong></span>
        <span style="font-size: 1.3em; font-weight: bold;">${result.percentageDisplay}</span>
      </div>
      
      ${result.exceedsLimit ? `
        <div class="warning-box">
          <strong>⚠️ ADVERTENCIA:</strong> ¡El costo del flete supera el límite del 10%!
        </div>
      ` : ''}
    </div>
  `;

  sectionResult.classList.remove('hidden');
  calculateMessage.textContent = '';
}

// ========== UTILITY FUNCTIONS ==========
function showMessage(element, message, type) {
  element.textContent = message;
  element.className = `message ${type}`;
}

// ========== STYLES FOR RESULTS ==========
const style = document.createElement('style');
style.innerHTML = `
  .invoice-details {
    background: #f9f9f9;
    border-left: 4px solid #2563EB;
    padding: 12px;
    margin-top: 12px;
    border-radius: 4px;
  }

  .detail-row {
    display: flex;
    justify-content: space-between;
    padding: 8px 0;
    border-bottom: 1px solid #e0e0e0;
  }

  .detail-row:last-child {
    border-bottom: none;
  }

  .result-summary {
    padding: 16px;
    border-radius: 8px;
    margin-bottom: 16px;
  }

  .result-summary.success {
    background: #DCFCE7;
    color: #16A34A;
    border: 2px solid #16A34A;
  }

  .result-summary.warning {
    background: #FEF3C7;
    color: #D97706;
    border: 2px solid #D97706;
  }

  .result-row {
    display: flex;
    justify-content: space-between;
    padding: 10px 0;
    border-bottom: 1px solid rgba(0,0,0,0.1);
  }

  .result-row:last-of-type:not(.highlight) {
    border-bottom: none;
  }

  .result-row.highlight {
    background: rgba(255,255,255,0.3);
    padding: 12px;
    margin: 12px 0;
    border-radius: 6px;
    border: none;
  }

  .warning-box {
    background: rgba(220, 38, 38, 0.1);
    border: 2px solid #DC2626;
    color: #DC2626;
    padding: 12px;
    border-radius: 6px;
    margin-top: 12px;
  }
`;
document.head.appendChild(style);
