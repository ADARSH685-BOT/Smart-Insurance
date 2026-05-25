export function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(value);
}

export function formatDate(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

export function getDaysRemaining(endDateString) {
  if (!endDateString) return 0;
  const today = new Date();
  const end = new Date(endDateString);
  const diffTime = end - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays > 0 ? diffDays : 0;
}

export function generatePolicyNumber(category) {
  const codes = {
    'health': 'HLTH',
    'life': 'LIFE',
    'vehicle': 'VEHC',
    'home': 'HOME'
  };
  const categoryCode = codes[category.toLowerCase()] || 'GENR';
  const randomNum = Math.floor(10000 + Math.random() * 90000);
  return `AT-${categoryCode}-${randomNum}`;
}

export function generateClaimNumber() {
  const randomNum = Math.floor(100000 + Math.random() * 900000);
  return `CLM-${randomNum}`;
}

export function generateTransactionNumber() {
  const randomNum = Math.floor(100000 + Math.random() * 900000);
  return `TXN-${randomNum}`;
}
