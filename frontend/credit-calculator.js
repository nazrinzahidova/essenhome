function downPaymentAmount(price, value) {
  const total = Number(price);
  const entered = Number(value);
  if (!Number.isFinite(total) || total <= 0) return null;
  return Math.min(Math.max(Number.isFinite(entered) ? entered : 0, 0), total);
}

function calculateCredit(price, months, downPayment = 0) {
  const total = Number(price);
  const principal = total - downPaymentAmount(total, downPayment);
  if (!Number.isFinite(principal) || principal < 0 || ![3, 6, 9, 12, 15, 18, 24].includes(Number(months))) return null;
  if (principal === 0) return { monthly: 0, annualRate: 0, remaining: 0 };
  const annualRate = months <= 12 ? 32 : 34;
  const monthlyRate = annualRate / 1200;
  const payment = principal * monthlyRate / (1 - Math.pow(1 + monthlyRate, -months));
  const monthly = Math.ceil(payment * 2 - 1e-9) / 2;
  return { monthly, annualRate, remaining: principal };
}

function calculateInterestFree(price, months, downPayment = 0) {
  const total = Number(price);
  const principal = total - downPaymentAmount(total, downPayment);
  if (!Number.isFinite(principal) || principal < 0 || ![3, 6].includes(Number(months))) return null;
  return { monthly: principal / Number(months), remaining: principal };
}

function initCreditCalculator(price) {
  const card = document.getElementById('creditCalculator');
  if (!card) return;
  const format = value => new Intl.NumberFormat('az-AZ', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value) + ' ₼';
  const input = document.getElementById('creditDownPayment');
  const remaining = document.getElementById('creditRemaining');
  const buttons = card.querySelectorAll('[data-credit-months]');
  let selectedMonths = 12;
  function update() {
    const result = calculateCredit(price, selectedMonths, input?.value);
    card.hidden = !result;
    if (!result) return;
    buttons.forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.creditMonths) === selectedMonths)));
    document.getElementById('creditMonthly').textContent = format(result.monthly);
    if (remaining) remaining.textContent = 'Qalıq məbləğ: ' + format(result.remaining);
  }
  if (input) {
    input.max = String(price);
    input.addEventListener('input', update);
  }
  buttons.forEach(button => button.addEventListener('click', () => { selectedMonths = Number(button.dataset.creditMonths); update(); }));
  update();
}

function initInterestFreeCalculator(price, availableMonths) {
  const card = document.getElementById('interestFreeCalculator');
  const months = [...new Set((Array.isArray(availableMonths) ? availableMonths : []).map(Number))]
    .filter(value => [3, 6].includes(value));
  if (!card || !months.length) return;
  const format = value => new Intl.NumberFormat('az-AZ', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value) + ' ₼';
  const input = document.getElementById('interestFreeDownPayment');
  const remaining = document.getElementById('interestFreeRemaining');
  const buttons = card.querySelectorAll('[data-interest-free-months]');
  let selectedMonths = months[0];
  function update() {
    const result = calculateInterestFree(price, selectedMonths, input?.value);
    card.hidden = !result;
    if (!result) return;
    buttons.forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.interestFreeMonths) === selectedMonths)));
    document.getElementById('interestFreeMonthly').textContent = format(result.monthly);
    if (remaining) remaining.textContent = 'Qalıq məbləğ: ' + format(result.remaining);
  }
  if (input) {
    input.max = String(price);
    input.addEventListener('input', update);
  }
  buttons.forEach(button => button.addEventListener('click', () => { selectedMonths = Number(button.dataset.interestFreeMonths); update(); }));
  update();
}

if (typeof module === 'object' && module.exports) module.exports = { calculateCredit, calculateInterestFree, downPaymentAmount };
