/* PMC - Pratham Medical Clinic | Pharmacy Billing & WhatsApp PDF
 * Zero-build single-script app (works on VS Code Live Server, GitHub Pages, or any static host).
 */
(function () {
  'use strict';

  const DEFAULT_LOGO_PATH = './pmc-logo.jpg';
  const STORAGE_KEYS = {
    medicines: 'pmc_medicines_v1',
    invoices: 'pmc_invoices_v1',
    settings: 'pmc_settings_v1',
  };

  const DEFAULT_SETTINGS = {
    shopName: 'PMC - Pratham Medical Clinic',
    tagline: 'Pharmacy & General Healthcare',
    address: 'Main Market Road, Near Bus Stand (Update in Settings)',
    phone: '9876543210',
    email: '',
    dlNumber: '',
    gstin: '',
    upiId: '',
    invoicePrefix: 'PMC',
    footerNote:
      'Thank you for visiting PMC - Pratham Medical Clinic! Get well soon. Please check medicine expiry before use.',
    watermarkOpacity: 0.09,
    logoDataUrl: '',
    nextInvoiceSeq: 1,
  };

  const CATEGORIES = [
    'Tablet',
    'Capsule',
    'Syrup',
    'Injection',
    'Ointment',
    'Drops',
    'Powder',
    'General',
  ];

  const NOW_ISO = new Date().toISOString();
  const SEED_MEDICINES = [
    {
      id: 'med-paracetamol-500',
      name: 'Paracetamol 500mg (Dolo / Crocin)',
      price: 32,
      mfgDate: '2026-03-10',
      expDate: '2028-02-28',
      batchNo: 'PCM2603',
      unit: 'Strip of 15',
      stock: 48,
      category: 'Tablet',
      createdAt: NOW_ISO,
      updatedAt: NOW_ISO,
    },
    {
      id: 'med-dolo-650',
      name: 'Dolo 650mg Tablet',
      price: 35,
      mfgDate: '2026-04-05',
      expDate: '2028-03-31',
      batchNo: 'DL65026A',
      unit: 'Strip of 15',
      stock: 60,
      category: 'Tablet',
      createdAt: NOW_ISO,
      updatedAt: NOW_ISO,
    },
    {
      id: 'med-pan-40',
      name: 'Pantoprazole 40mg (Pan 40)',
      price: 155,
      mfgDate: '2026-01-15',
      expDate: '2027-12-31',
      batchNo: 'PAN2601',
      unit: 'Strip of 15',
      stock: 28,
      category: 'Tablet',
      createdAt: NOW_ISO,
      updatedAt: NOW_ISO,
    },
    {
      id: 'med-cetirizine-10',
      name: 'Cetirizine 10mg Tablet',
      price: 22,
      mfgDate: '2025-11-20',
      expDate: '2027-10-31',
      batchNo: 'CTZ2511',
      unit: 'Strip of 10',
      stock: 52,
      category: 'Tablet',
      createdAt: NOW_ISO,
      updatedAt: NOW_ISO,
    },
    {
      id: 'med-amoxicillin-500',
      name: 'Amoxicillin 500mg Capsule',
      price: 88,
      mfgDate: '2026-02-12',
      expDate: '2028-01-31',
      batchNo: 'AMX2602',
      unit: 'Strip of 10',
      stock: 24,
      category: 'Capsule',
      createdAt: NOW_ISO,
      updatedAt: NOW_ISO,
    },
    {
      id: 'med-azithromycin-500',
      name: 'Azithromycin 500mg (Azee 500)',
      price: 118,
      mfgDate: '2026-05-01',
      expDate: '2028-04-30',
      batchNo: 'AZE2605',
      unit: 'Strip of 5',
      stock: 30,
      category: 'Tablet',
      createdAt: NOW_ISO,
      updatedAt: NOW_ISO,
    },
    {
      id: 'med-ors-powder',
      name: 'Electral ORS Powder 21.8g',
      price: 24,
      mfgDate: '2026-06-15',
      expDate: '2027-12-14',
      batchNo: 'ORS2606',
      unit: 'Sachet 21.8g',
      stock: 80,
      category: 'Powder',
      createdAt: NOW_ISO,
      updatedAt: NOW_ISO,
    },
    {
      id: 'med-benadryl-syrup',
      name: 'Benadryl Cough Syrup 100ml',
      price: 138,
      mfgDate: '2025-03-01',
      expDate: '2027-02-20',
      batchNo: 'BND2503',
      unit: 'Bottle 100ml',
      stock: 14,
      category: 'Syrup',
      createdAt: NOW_ISO,
      updatedAt: NOW_ISO,
    },
    {
      id: 'med-vitamin-c',
      name: 'Limcee Vitamin C 500mg Chewable',
      price: 27,
      mfgDate: '2026-02-18',
      expDate: '2027-08-31',
      batchNo: 'LMC2602',
      unit: 'Strip of 15',
      stock: 44,
      category: 'Tablet',
      createdAt: NOW_ISO,
      updatedAt: NOW_ISO,
    },
    {
      id: 'med-betadine-ointment',
      name: 'Betadine 10% Ointment 20g',
      price: 124,
      mfgDate: '2025-04-10',
      expDate: '2027-03-10',
      batchNo: 'BTD2504',
      unit: 'Tube 20g',
      stock: 16,
      category: 'Ointment',
      createdAt: NOW_ISO,
      updatedAt: NOW_ISO,
    },
    {
      id: 'med-digene-gel',
      name: 'Digene Antacid Gel Mint 200ml',
      price: 165,
      mfgDate: '2026-04-22',
      expDate: '2028-04-21',
      batchNo: 'DGN2604',
      unit: 'Bottle 200ml',
      stock: 18,
      category: 'Syrup',
      createdAt: NOW_ISO,
      updatedAt: NOW_ISO,
    },
    {
      id: 'med-combiflam',
      name: 'Combiflam Pain Relief Tablet',
      price: 46,
      mfgDate: '2026-01-28',
      expDate: '2028-01-27',
      batchNo: 'CBF2601',
      unit: 'Strip of 20',
      stock: 36,
      category: 'Tablet',
      createdAt: NOW_ISO,
      updatedAt: NOW_ISO,
    },
  ];

  // Crisp inline SVG icons (zero icon CDN needed)
  function icon(name, size) {
    const s = size || 16;
    const paths = {
      bill: '<rect x="5" y="3" width="14" height="18" rx="2"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="9" y1="12" x2="15" y2="12"/><line x1="9" y1="16" x2="12" y2="16"/>',
      pill: '<path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><line x1="8.5" y1="8.5" x2="15.5" y2="15.5"/>',
      history: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/>',
      settings:
        '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1.02 1.4 1.09H21a2 2 0 1 1 0 4h-.09c-.63.07-1.14.49-1.51 1Z"/>',
      search: '<circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.5" y2="16.5"/>',
      plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
      minus: '<line x1="5" y1="12" x2="19" y2="12"/>',
      trash:
        '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>',
      edit: '<path d="M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>',
      bag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>',
      user: '<circle cx="12" cy="8" r="4"/><path d="M20 21a8 8 0 0 0-16 0"/>',
      arrowRight: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
      close: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
      check: '<circle cx="12" cy="12" r="9"/><polyline points="9 12 11 14 15 10"/>',
      alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
      info: '<circle cx="12" cy="12" r="9"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',
      phone: '<rect x="6" y="2" width="12" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>',
      cash: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>',
      split: '<polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/>',
      download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
      upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
      whatsapp: '<path d="M21 11.5a8.4 8.4 0 0 1-12.5 7.3L3 20l1.3-5.3A8.4 8.4 0 1 1 21 11.5Z"/>',
      printer: '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
      ext: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
      eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
      save: '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>',
      reset: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
      chevDown: '<polyline points="6 9 12 15 18 9"/>',
      chevUp: '<polyline points="18 15 12 9 6 15"/>',
    };
    return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || ''}</svg>`;
  }

  // Utilities
  function esc(val) {
    return String(val == null ? '' : val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function round2(n) {
    return Math.round((Number(n) + Number.EPSILON) * 100) / 100;
  }

  function formatINR(amount) {
    const safe = Number.isFinite(amount) ? amount : 0;
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: safe % 1 === 0 ? 0 : 2,
      maximumFractionDigits: 2,
    }).format(safe);
  }

  function formatINRFixed(amount) {
    const safe = Number.isFinite(amount) ? amount : 0;
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(safe);
  }

  function formatPdfMoney(amount) {
    const safe = Number.isFinite(amount) ? amount : 0;
    return (
      'Rs. ' +
      new Intl.NumberFormat('en-IN', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(safe)
    );
  }

  function formatDateShort(dateStr) {
    if (!dateStr) return '-';
    const p = dateStr.split('-');
    if (p.length === 3) {
      const d = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
      if (!Number.isNaN(d.getTime())) {
        return d.toLocaleDateString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        });
      }
    }
    return dateStr;
  }

  function formatDateCompact(dateStr) {
    if (!dateStr) return '-';
    const p = dateStr.split('-');
    if (p.length === 3) {
      const d = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
      if (!Number.isNaN(d.getTime())) {
        return d.toLocaleDateString('en-IN', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
        });
      }
    }
    return dateStr;
  }

  function formatDateTime(isoStr) {
    const d = new Date(isoStr);
    if (Number.isNaN(d.getTime())) return isoStr;
    return d.toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  }

  function getExpiryStatus(expDateStr) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const p = String(expDateStr || '').split('-');
    const exp = p.length === 3 ? new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2])) : new Date(expDateStr);
    if (Number.isNaN(exp.getTime())) return { status: 'valid', label: 'Good', daysLeft: 999 };
    exp.setHours(0, 0, 0, 0);
    const daysLeft = Math.ceil((exp.getTime() - today.getTime()) / 86400000);
    if (daysLeft < 0) return { status: 'expired', label: 'Expired', daysLeft };
    if (daysLeft === 0) return { status: 'expiring-soon', label: 'Expires today', daysLeft: 0 };
    if (daysLeft <= 90) return { status: 'expiring-soon', label: `Exp in ${daysLeft}d`, daysLeft };
    return { status: 'valid', label: 'Good', daysLeft };
  }

  function normalizePhone(input) {
    let digits = String(input || '').replace(/\D/g, '');
    if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
    else if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
    return digits.slice(0, 10);
  }

  function isValidPhone(input) {
    return /^[6-9]\d{9}$/.test(normalizePhone(input));
  }

  function getPayLabel(method) {
    if (method === 'upi') return 'UPI';
    if (method === 'cash') return 'Cash';
    return 'UPI & Cash';
  }

  function generateInvoiceNumber(prefix, seq) {
    const p = String(prefix || 'PMC').trim().toUpperCase().replace(/[^A-Z0-9-]/g, '') || 'PMC';
    return `${p}-${new Date().getFullYear()}-${String(Math.max(1, seq)).padStart(4, '0')}`;
  }

  const ONES = [
    '', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine',
    'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen',
    'Seventeen', 'Eighteen', 'Nineteen',
  ];
  const TENS = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

  function twoWords(n) {
    return n < 20 ? ONES[n] : `${TENS[Math.floor(n / 10)]}${n % 10 ? ' ' + ONES[n % 10] : ''}`;
  }

  function intToIndianWords(num) {
    if (num === 0) return 'Zero';
    const out = [];
    const cr = Math.floor(num / 10000000); num %= 10000000;
    const lk = Math.floor(num / 100000); num %= 100000;
    const th = Math.floor(num / 1000); num %= 1000;
    const hd = Math.floor(num / 100); num %= 100;
    if (cr) out.push(`${intToIndianWords(cr)} Crore`);
    if (lk) out.push(`${twoWords(lk)} Lakh`);
    if (th) out.push(`${twoWords(th)} Thousand`);
    if (hd) out.push(`${ONES[hd]} Hundred`);
    if (num) out.push(twoWords(num));
    return out.join(' ');
  }

  function amountToWords(amount) {
    const safe = Math.max(0, round2(amount));
    const rs = Math.floor(safe);
    const ps = Math.round((safe - rs) * 100);
    return ps > 0
      ? `Rupees ${intToIndianWords(rs)} and ${twoWords(ps)} Paise Only`
      : `Rupees ${intToIndianWords(rs)} Only`;
  }

  function isSameDay(iso, d2) {
    const d1 = new Date(iso);
    return (
      d1.getFullYear() === d2.getFullYear() &&
      d1.getMonth() === d2.getMonth() &&
      d1.getDate() === d2.getDate()
    );
  }

  // Storage
  function readStore(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeStore(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // ignore quota error
    }
  }

  function loadInitialMedicines() {
    const saved = readStore(STORAGE_KEYS.medicines, null);
    if (Array.isArray(saved)) return saved;
    writeStore(STORAGE_KEYS.medicines, SEED_MEDICINES);
    return SEED_MEDICINES.slice();
  }

  function loadInitialInvoices() {
    const saved = readStore(STORAGE_KEYS.invoices, null);
    return Array.isArray(saved) ? saved : [];
  }

  function loadInitialSettings() {
    const saved = readStore(STORAGE_KEYS.settings, null);
    if (!saved) return { ...DEFAULT_SETTINGS };
    return {
      ...DEFAULT_SETTINGS,
      ...saved,
      watermarkOpacity:
        typeof saved.watermarkOpacity === 'number'
          ? Math.min(0.22, Math.max(0.04, saved.watermarkOpacity))
          : DEFAULT_SETTINGS.watermarkOpacity,
      nextInvoiceSeq:
        typeof saved.nextInvoiceSeq === 'number' && saved.nextInvoiceSeq >= 1
          ? saved.nextInvoiceSeq
          : 1,
    };
  }

  // App State
  const state = {
    tab: 'billing',
    medicines: loadInitialMedicines(),
    invoices: loadInitialInvoices(),
    settings: loadInitialSettings(),

    // Billing draft
    cart: [],
    customerName: '',
    customerPhone: '',
    doctorName: '',
    notes: '',
    discountType: 'percent',
    discountValue: 0,
    showOptionalMeta: false,
    searchQuery: '',
    searchOpen: false,
    searchHighlight: 0,

    // Inventory filters
    invSearch: '',
    invFilter: 'all',
    invDeleteId: null,

    // History filters
    histRange: 'all',
    histSearch: '',
    histMethod: 'all',
    histDeleteId: null,

    // Settings draft
    settingsDraft: null,
    settingsPreviewIso: new Date().toISOString(),

    // Modals
    paymentModal: null, // { method, upiInput, cashInput, cashReceived, upiRef, error }
    billModal: null, // { invoice, mode, phoneInput, desktopHint, busy }
    medModal: null, // { id?, name, price, mfgDate, expDate, batchNo, unit, stock, category, error }
  };

  state.settingsDraft = { ...state.settings };

  function saveAll() {
    writeStore(STORAGE_KEYS.medicines, state.medicines);
    writeStore(STORAGE_KEYS.invoices, state.invoices);
    writeStore(STORAGE_KEYS.settings, state.settings);
  }

  function activeLogoSrc(customDataUrl) {
    return customDataUrl && customDataUrl.trim() ? customDataUrl : DEFAULT_LOGO_PATH;
  }

  // Calculations
  function getBillTotals() {
    const subtotal = round2(state.cart.reduce((s, item) => s + item.lineTotal, 0));
    let discountAmount = 0;
    if (state.discountValue > 0 && subtotal > 0) {
      if (state.discountType === 'percent') {
        discountAmount = round2(Math.min(subtotal, (subtotal * Math.min(100, state.discountValue)) / 100));
      } else {
        discountAmount = round2(Math.min(subtotal, state.discountValue));
      }
    }
    const grandTotal = round2(Math.max(0, subtotal - discountAmount));
    const totalQty = state.cart.reduce((s, i) => s + i.quantity, 0);
    return { subtotal, discountAmount, grandTotal, totalQty };
  }

  function getExpiringCount() {
    return state.medicines.filter((m) => {
      const s = getExpiryStatus(m.expDate).status;
      return s === 'expired' || s === 'expiring-soon';
    }).length;
  }

  function getSearchMatches(q) {
    const terms = String(q || '').trim().toLowerCase().split(/\s+/).filter(Boolean);
    const list =
      terms.length === 0
        ? state.medicines.slice(0, 8)
        : state.medicines.filter((m) => {
            const hay = `${m.name} ${m.batchNo || ''} ${m.category || ''} ${m.unit || ''}`.toLowerCase();
            return terms.every((t) => hay.includes(t));
          });
    return list.slice(0, 10);
  }

  // Toast
  let toastTimer = null;
  function notify(msg, tone) {
    const root = document.getElementById('toast-root');
    if (!root) return;
    const t = tone || 'success';
    const ic = t === 'error' ? 'alert' : t === 'info' ? 'info' : 'check';
    root.innerHTML = `<div class="toast ${t}">${icon(ic, 16)}<span>${esc(msg)}</span></div>`;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      root.innerHTML = '';
    }, 3600);
  }

  // QR Code Data URL
  function makeUpiQrDataUrl(upiId, shopName, amount) {
    if (!upiId || !upiId.trim() || !amount || amount <= 0) return '';
    if (typeof window.qrcode !== 'function') return '';
    try {
      const uri = `upi://pay?pa=${encodeURIComponent(upiId.trim())}&pn=${encodeURIComponent(shopName)}&am=${Number(amount).toFixed(2)}&cu=INR`;
      const qr = window.qrcode(0, 'M');
      qr.addData(uri);
      qr.make();
      return qr.createDataURL(5, 2);
    } catch {
      return '';
    }
  }

  // Logo Canvas Preparation (Transparent corners for header, transparent white for watermark)
  const logoCache = new Map();
  function prepareLogos(customDataUrl) {
    const src = activeLogoSrc(customDataUrl);
    if (logoCache.has(src)) return Promise.resolve(logoCache.get(src));

    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        try {
          const maxDim = 640;
          const scale = Math.min(1, maxDim / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
          const w = Math.max(1, Math.round((img.naturalWidth || 512) * scale));
          const h = Math.max(1, Math.round((img.naturalHeight || 512) * scale));
          const aspect = w / h;

          // Header PNG: flood-fill outer white corners only
          const hc = document.createElement('canvas');
          hc.width = w; hc.height = h;
          const hctx = hc.getContext('2d');
          hctx.drawImage(img, 0, 0, w, h);
          const hImg = hctx.getImageData(0, 0, w, h);
          const hd = hImg.data;
          const visited = new Uint8Array(w * h);
          const q = new Int32Array(w * h);
          let qh = 0, qt = 0;
          const isW = (r, g, b, a) => a < 10 || (r >= 242 && g >= 242 && b >= 242);
          const push = (x, y) => {
            const idx = y * w + x;
            if (visited[idx]) return;
            const p = idx * 4;
            if (isW(hd[p], hd[p + 1], hd[p + 2], hd[p + 3])) {
              visited[idx] = 1;
              q[qt++] = idx;
            }
          };
          for (let x = 0; x < w; x++) { push(x, 0); push(x, h - 1); }
          for (let y = 0; y < h; y++) { push(0, y); push(w - 1, y); }
          while (qh < qt) {
            const idx = q[qh++];
            hd[idx * 4 + 3] = 0;
            const x = idx % w;
            const y = (idx - x) / w;
            if (x > 0) push(x - 1, y);
            if (x < w - 1) push(x + 1, y);
            if (y > 0) push(x, y - 1);
            if (y < h - 1) push(x, y + 1);
          }
          hctx.putImageData(hImg, 0, 0);
          const headerUrl = hc.toDataURL('image/png');

          // Watermark PNG: make all near-white pixels transparent
          const wc = document.createElement('canvas');
          wc.width = w; wc.height = h;
          const wctx = wc.getContext('2d');
          wctx.drawImage(img, 0, 0, w, h);
          const wImg = wctx.getImageData(0, 0, w, h);
          const wd = wImg.data;
          for (let i = 0; i < wd.length; i += 4) {
            const lum = 0.299 * wd[i] + 0.587 * wd[i + 1] + 0.114 * wd[i + 2];
            if (lum >= 244) wd[i + 3] = 0;
            else if (lum > 220) wd[i + 3] = Math.round(wd[i + 3] * ((244 - lum) / 24));
          }
          wctx.putImageData(wImg, 0, 0);
          const watermarkUrl = wc.toDataURL('image/png');

          const res = { headerUrl, watermarkUrl, aspect };
          logoCache.set(src, res);
          resolve(res);
        } catch (err) {
          reject(err);
        }
      };
      img.onerror = reject;
      img.src = src;
    });
  }

  // Watermarked A4 PDF Generator (jsPDF + AutoTable)
  async function generateBillPdfDoc(invoice, settings) {
    if (!window.jspdf || !window.jspdf.jsPDF) {
      throw new Error('PDF library not loaded. Please check your internet connection.');
    }
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true });

    const NAVY = [0, 53, 117];
    const GREEN = [20, 138, 24];
    const SLATE_900 = [15, 23, 42];
    const SLATE_600 = [71, 85, 105];
    const SLATE_400 = [148, 163, 184];
    const BORDER = [214, 223, 234];
    const PAGE_W = 210;
    const PAGE_H = 297;
    const MX = 14;
    const CW = PAGE_W - MX * 2;

    let logos = null;
    try {
      logos = await prepareLogos(settings.logoDataUrl);
    } catch {
      logos = null;
    }

    const decoratedPages = new Set();
    function decoratePage(pageNum) {
      if (decoratedPages.has(pageNum)) return;
      decoratedPages.add(pageNum);

      // Top & bottom brand bars + outer frame
      doc.setFillColor(...NAVY);
      doc.rect(0, 0, PAGE_W * 0.65, 3.2, 'F');
      doc.setFillColor(...GREEN);
      doc.rect(PAGE_W * 0.65, 0, PAGE_W * 0.35, 3.2, 'F');
      doc.setFillColor(...GREEN);
      doc.rect(0, PAGE_H - 2.4, PAGE_W * 0.35, 2.4, 'F');
      doc.setFillColor(...NAVY);
      doc.rect(PAGE_W * 0.35, PAGE_H - 2.4, PAGE_W * 0.65, 2.4, 'F');
      doc.setDrawColor(...BORDER);
      doc.setLineWidth(0.3);
      doc.roundedRect(8, 8, PAGE_W - 16, PAGE_H - 16, 2, 2, 'S');

      // Centered logo watermark behind all content
      const opacity = Math.min(0.24, Math.max(0.04, settings.watermarkOpacity || 0.09));
      doc.saveGraphicsState();
      try {
        doc.setGState(new doc.GState({ opacity }));
      } catch {
        // fallback
      }
      if (logos) {
        const wmSize = 126;
        const wmW = logos.aspect >= 1 ? wmSize : wmSize * logos.aspect;
        const wmH = logos.aspect >= 1 ? wmSize / logos.aspect : wmSize;
        doc.addImage(logos.watermarkUrl, 'PNG', (PAGE_W - wmW) / 2, (PAGE_H - wmH) / 2 + 4, wmW, wmH, 'pmc-wm', 'FAST');
      } else {
        doc.setTextColor(...NAVY);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(34);
        doc.text(settings.shopName.toUpperCase(), PAGE_W / 2, PAGE_H / 2, { align: 'center', angle: 32 });
      }
      doc.restoreGraphicsState();
    }

    decoratePage(1);

    // Header
    let y = 14;
    const logoSize = 27;
    if (logos) {
      const lw = logos.aspect >= 1 ? logoSize : logoSize * logos.aspect;
      const lh = logos.aspect >= 1 ? logoSize / logos.aspect : logoSize;
      doc.addImage(logos.headerUrl, 'PNG', MX, y, lw, lh, 'pmc-logo', 'FAST');
    }

    const tx = logos ? MX + logoSize + 4.5 : MX;
    const maxW = PAGE_W - MX - 58 - tx;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14.5);
    doc.setTextColor(...NAVY);
    const nameLines = doc.splitTextToSize(settings.shopName.toUpperCase(), maxW);
    doc.text(nameLines, tx, y + 6);
    let iy = y + 6 + (nameLines.length - 1) * 5.6 + 4.8;

    if (settings.tagline) {
      doc.setFontSize(8.5);
      doc.setTextColor(...GREEN);
      doc.text(settings.tagline, tx, iy);
      iy += 4.3;
    }

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...SLATE_600);
    if (settings.address) {
      const addrLines = doc.splitTextToSize(settings.address, maxW);
      doc.text(addrLines, tx, iy);
      iy += addrLines.length * 3.8;
    }
    const cBits = [];
    if (settings.phone) cBits.push(`Ph: +91 ${settings.phone}`);
    if (settings.email) cBits.push(settings.email);
    if (cBits.length) {
      doc.text(cBits.join('  |  '), tx, iy);
      iy += 3.8;
    }
    const lBits = [];
    if (settings.dlNumber) lBits.push(`DL No.: ${settings.dlNumber}`);
    if (settings.gstin) lBits.push(`GSTIN: ${settings.gstin}`);
    if (lBits.length) {
      doc.text(lBits.join('  |  '), tx, iy);
      iy += 3.8;
    }

    // Invoice badge
    const bw = 52;
    const bx = PAGE_W - MX - bw;
    doc.setFillColor(...NAVY);
    doc.roundedRect(bx, y + 1, bw, 7.5, 1.5, 1.5, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(255, 255, 255);
    doc.text('TAX INVOICE / BILL', bx + bw / 2, y + 5.9, { align: 'center' });
    doc.setFontSize(9.5);
    doc.setTextColor(...SLATE_900);
    doc.text(invoice.invoiceNumber, PAGE_W - MX, y + 14.5, { align: 'right' });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.8);
    doc.setTextColor(...SLATE_600);
    doc.text(formatDateTime(invoice.createdAt), PAGE_W - MX, y + 19.3, { align: 'right' });

    y = Math.max(y + logoSize + 4, iy + 3.5);
    doc.setDrawColor(...GREEN);
    doc.setLineWidth(0.75);
    doc.line(MX, y, PAGE_W - MX, y);
    y += 5;

    // Customer & Payment box
    const boxH = invoice.doctorName ? 23 : 19;
    doc.setDrawColor(...BORDER);
    doc.setLineWidth(0.35);
    doc.roundedRect(MX, y, CW, boxH, 1.8, 1.8, 'S');
    const sx = MX + CW * 0.54;
    doc.line(sx, y + 2.5, sx, y + boxH - 2.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...NAVY);
    doc.text('BILLED TO', MX + 3.5, y + 5);
    doc.setFontSize(9.5);
    doc.setTextColor(...SLATE_900);
    doc.text(invoice.customerName || 'Walk-in Customer', MX + 3.5, y + 10.5);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...SLATE_600);
    doc.text(
      invoice.customerPhone ? `WhatsApp / Ph: +91 ${invoice.customerPhone}` : 'Phone: Not provided',
      MX + 3.5,
      y + 15.2,
    );
    if (invoice.doctorName) {
      doc.text(`Prescribed by: ${invoice.doctorName}`, MX + 3.5, y + 19.6);
    }

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...NAVY);
    doc.text('PAYMENT DETAILS', sx + 4, y + 5);
    doc.setFillColor(...GREEN);
    doc.roundedRect(PAGE_W - MX - 18, y + 2.6, 14.5, 4.8, 1.2, 1.2, 'F');
    doc.setFontSize(6.8);
    doc.setTextColor(255, 255, 255);
    doc.text('PAID', PAGE_W - MX - 10.75, y + 5.9, { align: 'center' });
    doc.setFontSize(9.2);
    doc.setTextColor(...SLATE_900);
    doc.text(`Mode: ${getPayLabel(invoice.payment.method)}`, sx + 4, y + 10.5);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.8);
    doc.setTextColor(...SLATE_600);
    let payText = '';
    if (invoice.payment.method === 'both') {
      payText = `UPI: ${formatPdfMoney(invoice.payment.upiAmount)}  |  Cash: ${formatPdfMoney(invoice.payment.cashAmount)}`;
    } else if (invoice.payment.method === 'upi') {
      payText = invoice.payment.upiReference
        ? `UPI Paid (${invoice.payment.upiReference})`
        : `Paid via UPI: ${formatPdfMoney(invoice.payment.upiAmount)}`;
    } else {
      payText = `Paid via Cash: ${formatPdfMoney(invoice.payment.cashAmount)}`;
      if (invoice.payment.changeReturned > 0) {
        payText += ` (Change: ${formatPdfMoney(invoice.payment.changeReturned)})`;
      }
    }
    doc.text(doc.splitTextToSize(payText, PAGE_W - MX - sx - 6), sx + 4, y + 15.2);
    y += boxH + 6;

    // Items table (transparent body rows so watermark shows cleanly)
    const rows = invoice.items.map((item, idx) => {
      const sub = [];
      if (item.unit) sub.push(item.unit);
      if (item.batchNo) sub.push(`Batch: ${item.batchNo}`);
      return [
        String(idx + 1),
        sub.length ? `${item.name}\n${sub.join('  |  ')}` : item.name,
        formatDateCompact(item.mfgDate),
        formatDateCompact(item.expDate),
        String(item.quantity),
        formatPdfMoney(item.unitPrice),
        formatPdfMoney(item.lineTotal),
      ];
    });

    doc.autoTable({
      startY: y,
      margin: { left: MX, right: MX, top: 16, bottom: 20 },
      head: [['#', 'Medicine / Item Name', 'MFG Date', 'EXP Date', 'Qty', 'Price', 'Amount']],
      body: rows,
      theme: 'plain',
      headStyles: {
        fillColor: NAVY,
        textColor: [255, 255, 255],
        fontStyle: 'bold',
        fontSize: 8.2,
        cellPadding: { top: 3.2, right: 2.5, bottom: 3.2, left: 2.5 },
        valign: 'middle',
      },
      bodyStyles: {
        fillColor: false,
        textColor: SLATE_900,
        fontSize: 8.2,
        cellPadding: { top: 3, right: 2.5, bottom: 3, left: 2.5 },
        lineColor: [220, 228, 238],
        lineWidth: { bottom: 0.25 },
        valign: 'middle',
      },
      columnStyles: {
        0: { cellWidth: 9, halign: 'center' },
        1: { cellWidth: 'auto', halign: 'left' },
        2: { cellWidth: 22, halign: 'center' },
        3: { cellWidth: 22, halign: 'center' },
        4: { cellWidth: 12, halign: 'center' },
        5: { cellWidth: 25, halign: 'right' },
        6: { cellWidth: 27, halign: 'right', fontStyle: 'bold' },
      },
      willDrawPage: (data) => decoratePage(data.pageNumber),
      didParseCell: (data) => {
        if (data.section === 'head') {
          if ([0, 2, 3, 4].includes(data.column.index)) data.cell.styles.halign = 'center';
          else if (data.column.index >= 5) data.cell.styles.halign = 'right';
        }
      },
    });

    let fy = (doc.lastAutoTable ? doc.lastAutoTable.finalY : y + 25) + 6;
    if (fy > PAGE_H - 76) {
      doc.addPage();
      decoratePage(doc.getNumberOfPages());
      fy = 20;
    }

    const rx = PAGE_W - MX;
    const tw = 78;
    const totX = rx - tw;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...NAVY);
    doc.text('AMOUNT IN WORDS', MX, fy + 4);
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(8.2);
    doc.setTextColor(...SLATE_900);
    const wordLines = doc.splitTextToSize(amountToWords(invoice.grandTotal), totX - MX - 8);
    doc.text(wordLines, MX, fy + 9);

    let lby = fy + 9 + wordLines.length * 4;
    if (invoice.notes) {
      lby += 2;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.3);
      doc.setTextColor(...SLATE_600);
      doc.text('NOTES:', MX, lby);
      doc.setFont('helvetica', 'normal');
      const nl = doc.splitTextToSize(invoice.notes, totX - MX - 8);
      doc.text(nl, MX, lby + 3.8);
      lby += 4 + nl.length * 3.6;
    }

    let ty = fy + 1;
    const totalQty = invoice.items.reduce((s, i) => s + i.quantity, 0);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.4);
    doc.setTextColor(...SLATE_600);
    doc.text(`Subtotal (${invoice.items.length} items, ${totalQty} qty)`, totX + 2, ty + 3.5);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...SLATE_900);
    doc.text(formatPdfMoney(invoice.subtotal), rx - 2, ty + 3.5, { align: 'right' });
    ty += 6.2;

    if (invoice.discountAmount > 0) {
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...GREEN);
      const dl = invoice.discountType === 'percent' ? `Discount (${invoice.discountValue}%)` : 'Discount';
      doc.text(dl, totX + 2, ty + 3.5);
      doc.text(`- ${formatPdfMoney(invoice.discountAmount)}`, rx - 2, ty + 3.5, { align: 'right' });
      ty += 6.2;
    }

    doc.setFillColor(...NAVY);
    doc.roundedRect(totX, ty + 0.5, tw, 9.5, 1.5, 1.5, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(255, 255, 255);
    doc.text('GRAND TOTAL', totX + 3.5, ty + 6.5);
    doc.text(formatPdfMoney(invoice.grandTotal), rx - 3.5, ty + 6.5, { align: 'right' });
    ty += 13;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.8);
    doc.setTextColor(...SLATE_600);
    if (invoice.payment.method === 'both') {
      doc.text('Paid via UPI', totX + 2, ty + 2.5);
      doc.text(formatPdfMoney(invoice.payment.upiAmount), rx - 2, ty + 2.5, { align: 'right' });
      ty += 4.8;
      doc.text('Paid via Cash', totX + 2, ty + 2.5);
      doc.text(formatPdfMoney(invoice.payment.cashAmount), rx - 2, ty + 2.5, { align: 'right' });
      ty += 4.8;
    } else if (invoice.payment.method === 'upi') {
      doc.text('Paid via UPI', totX + 2, ty + 2.5);
      doc.text(formatPdfMoney(invoice.payment.upiAmount), rx - 2, ty + 2.5, { align: 'right' });
      ty += 4.8;
    } else {
      doc.text('Paid via Cash', totX + 2, ty + 2.5);
      doc.text(formatPdfMoney(invoice.payment.cashAmount), rx - 2, ty + 2.5, { align: 'right' });
      ty += 4.8;
      if (invoice.payment.cashReceived > invoice.grandTotal) {
        doc.text('Cash Received', totX + 2, ty + 2.5);
        doc.text(formatPdfMoney(invoice.payment.cashReceived), rx - 2, ty + 2.5, { align: 'right' });
        ty += 4.8;
        doc.text('Change Returned', totX + 2, ty + 2.5);
        doc.text(formatPdfMoney(invoice.payment.changeReturned || 0), rx - 2, ty + 2.5, { align: 'right' });
        ty += 4.8;
      }
    }

    const fBase = Math.min(Math.max(Math.max(ty, lby) + 14, PAGE_H - 38), PAGE_H - 36);
    doc.setDrawColor(...BORDER);
    doc.setLineWidth(0.3);
    doc.line(MX, fBase - 4, rx, fBase - 4);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...GREEN);
    doc.text('Thank you for your trust!', MX, fBase + 1.5);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.6);
    doc.setTextColor(...SLATE_600);
    doc.text(doc.splitTextToSize(settings.footerNote || 'Get well soon!', 112), MX, fBase + 6);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(...NAVY);
    doc.text(`For ${settings.shopName}`, rx, fBase + 1.5, { align: 'right' });
    doc.setDrawColor(...SLATE_400);
    doc.setLineWidth(0.25);
    doc.line(rx - 48, fBase + 13.5, rx, fBase + 13.5);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.3);
    doc.setTextColor(...SLATE_600);
    doc.text('Authorized Signatory', rx, fBase + 17.5, { align: 'right' });

    const totalPages = doc.getNumberOfPages();
    for (let p = 1; p <= totalPages; p++) {
      doc.setPage(p);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7);
      doc.setTextColor(...SLATE_400);
      doc.text(
        `${settings.shopName}  •  Computer Generated Bill  •  Page ${p} of ${totalPages}`,
        PAGE_W / 2,
        PAGE_H - 10.5,
        { align: 'center' },
      );
    }
    return doc;
  }

  function pdfFilename(inv) {
    return `PMC-Bill-${String(inv.invoiceNumber).replace(/[^A-Za-z0-9-_]/g, '')}.pdf`;
  }

  async function downloadBillPdf(inv) {
    const doc = await generateBillPdfDoc(inv, state.settings);
    const fn = pdfFilename(inv);
    doc.save(fn);
    return fn;
  }

  function buildWhatsAppCaption(inv) {
    const lines = [
      `*${state.settings.shopName}*`,
      `Invoice No: *${inv.invoiceNumber}*`,
      `Date: ${formatDateTime(inv.createdAt)}`,
      `Customer: ${inv.customerName || 'Valued Customer'}`,
      '',
      '*Medicines:*',
    ];
    inv.items.forEach((item, i) => {
      lines.push(`${i + 1}. ${item.name} × ${item.quantity} = ${formatPdfMoney(item.lineTotal)}`);
    });
    lines.push('');
    if (inv.discountAmount > 0) {
      lines.push(`Subtotal: ${formatPdfMoney(inv.subtotal)}`);
      lines.push(`Discount: -${formatPdfMoney(inv.discountAmount)}`);
    }
    lines.push(`*Total Paid: ${formatPdfMoney(inv.grandTotal)}*`);
    if (inv.payment.method === 'both') {
      lines.push(`Payment: UPI (${formatPdfMoney(inv.payment.upiAmount)}) + Cash (${formatPdfMoney(inv.payment.cashAmount)})`);
    } else {
      lines.push(`Payment Mode: ${getPayLabel(inv.payment.method)}`);
    }
    lines.push('', 'Please find your official bill PDF attached.', state.settings.footerNote || 'Thank you! Get well soon.');
    return lines.join('\n');
  }

  async function shareBillOnWhatsApp(inv, overridePhone) {
    const doc = await generateBillPdfDoc(inv, state.settings);
    const blob = doc.output('blob');
    const filename = pdfFilename(inv);
    const file = new File([blob], filename, { type: 'application/pdf' });
    const caption = buildWhatsAppCaption(inv);
    const phone = normalizePhone(overridePhone != null ? overridePhone : inv.customerPhone);

    // Mobile/supported browsers: Native share with PDF file directly to WhatsApp
    if (navigator.canShare && navigator.canShare({ files: [file] }) && navigator.share) {
      try {
        await navigator.share({
          title: `${state.settings.shopName} - Bill ${inv.invoiceNumber}`,
          text: caption,
          files: [file],
        });
        return { mode: 'native-share', filename, copied: false };
      } catch (err) {
        if (err && err.name === 'AbortError') return { mode: 'cancelled', filename, copied: false };
      }
    }

    // Desktop fallback: auto-download PDF + copy caption + open WhatsApp chat
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);

    let copied = false;
    try {
      await navigator.clipboard.writeText(caption);
      copied = true;
    } catch {
      copied = false;
    }

    const encoded = encodeURIComponent(caption);
    const waUrl = phone ? `https://wa.me/91${phone}?text=${encoded}` : `https://wa.me/?text=${encoded}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    return { mode: 'download-and-open', filename, copied };
  }

  // Invoice HTML Preview Renderer (with logo + centered watermark)
  function renderInvoicePaperHTML(inv, settings, opts) {
    const compact = Boolean(opts && opts.compact);
    const idAttr = opts && opts.id ? `id="${esc(opts.id)}"` : '';
    const logo = activeLogoSrc(settings.logoDataUrl);
    const wmOp = Math.min(0.24, Math.max(0.04, settings.watermarkOpacity || 0.09));
    const totalQty = inv.items.reduce((s, i) => s + i.quantity, 0);

    let payDetail = '';
    if (inv.payment.method === 'both') {
      payDetail = `UPI: ${formatINRFixed(inv.payment.upiAmount)} &nbsp;|&nbsp; Cash: ${formatINRFixed(inv.payment.cashAmount)}`;
    } else if (inv.payment.method === 'upi') {
      payDetail = `Paid via UPI: ${formatINRFixed(inv.payment.upiAmount)}${inv.payment.upiReference ? ` (Ref: ${esc(inv.payment.upiReference)})` : ''}`;
    } else {
      payDetail = `Paid via Cash: ${formatINRFixed(inv.payment.cashAmount)}${inv.payment.changeReturned > 0 ? ` (Change: ${formatINRFixed(inv.payment.changeReturned)})` : ''}`;
    }

    const rowsHtml = inv.items
      .map((item, idx) => {
        const sub = [item.unit, item.batchNo ? `Batch: ${item.batchNo}` : ''].filter(Boolean).join(' • ');
        return `
        <tr>
          <td class="ta-center tabular" style="color:#64748b">${idx + 1}</td>
          <td>
            <div style="font-weight:600;color:#0f172a">${esc(item.name)}</div>
            ${sub ? `<div style="font-size:10px;color:#64748b">${esc(sub)}</div>` : ''}
          </td>
          <td class="ta-center tabular" style="color:#475569">${esc(formatDateCompact(item.mfgDate))}</td>
          <td class="ta-center tabular" style="color:#475569">${esc(formatDateCompact(item.expDate))}</td>
          <td class="ta-center tabular" style="font-weight:600">${item.quantity}</td>
          <td class="ta-right tabular" style="color:#334155">${formatINRFixed(item.unitPrice)}</td>
          <td class="ta-right tabular" style="font-weight:700;color:#0f172a">${formatINRFixed(item.lineTotal)}</td>
        </tr>`;
      })
      .join('');

    return `
    <div ${idAttr} class="invoice-paper ${compact ? 'compact' : ''}">
      <div class="brand-stripe thick"><div class="s-navy"></div><div class="s-green"></div></div>
      <div class="invoice-watermark" aria-hidden="true">
        <img src="${esc(logo)}" alt="" style="opacity:${wmOp}" />
      </div>
      <div class="invoice-content">
        <div class="inv-header">
          <div class="inv-brand">
            <img class="inv-logo" src="${esc(logo)}" alt="${esc(settings.shopName)}" />
            <div>
              <div class="inv-shop-name">${esc(settings.shopName)}</div>
              ${settings.tagline ? `<div class="inv-tag">${esc(settings.tagline)}</div>` : ''}
              ${settings.address ? `<div class="inv-meta-text">${esc(settings.address)}</div>` : ''}
              <div class="inv-meta-text">
                ${[
                  settings.phone ? `Ph: +91 ${esc(settings.phone)}` : '',
                  settings.email ? esc(settings.email) : '',
                  settings.dlNumber ? `DL No.: ${esc(settings.dlNumber)}` : '',
                  settings.gstin ? `GSTIN: ${esc(settings.gstin)}` : '',
                ].filter(Boolean).join(' &nbsp;|&nbsp; ')}
              </div>
            </div>
          </div>
          <div class="inv-badge-box">
            <span class="inv-pill">Tax Invoice / Bill</span>
            <div class="inv-num">${esc(inv.invoiceNumber)}</div>
            <div class="inv-date">${esc(formatDateTime(inv.createdAt))}</div>
          </div>
        </div>

        <div class="inv-info-box">
          <div class="inv-info-left">
            <div class="inv-info-label">Billed To</div>
            <div class="inv-info-title">${esc(inv.customerName || 'Walk-in Customer')}</div>
            <div class="inv-info-sub tabular">${inv.customerPhone ? `WhatsApp / Ph: +91 ${esc(inv.customerPhone)}` : 'Phone: Not provided'}</div>
            ${inv.doctorName ? `<div class="inv-info-sub">Prescribed by: ${esc(inv.doctorName)}</div>` : ''}
          </div>
          <div class="inv-info-right">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
              <span class="inv-info-label">Payment Details</span>
              <span class="badge solid-green" style="border-radius:4px">PAID</span>
            </div>
            <div class="inv-info-title">Mode: ${getPayLabel(inv.payment.method)}</div>
            <div class="inv-info-sub tabular">${payDetail}</div>
          </div>
        </div>

        <div class="table-wrap">
          <table class="inv-table">
            <thead>
              <tr>
                <th class="ta-center" style="width:30px">#</th>
                <th>Medicine / Item Name</th>
                <th class="ta-center" style="width:74px">MFG</th>
                <th class="ta-center" style="width:74px">EXP</th>
                <th class="ta-center" style="width:42px">Qty</th>
                <th class="ta-right" style="width:74px">Price</th>
                <th class="ta-right" style="width:82px">Amount</th>
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>

        <div class="inv-summary">
          <div style="flex:1">
            <div class="inv-info-label">Amount in Words</div>
            <div style="font-size:11.5px;font-style:italic;color:#1e293b;margin-top:2px">${esc(amountToWords(inv.grandTotal))}</div>
            ${inv.notes ? `<div style="font-size:11px;color:#475569;margin-top:8px"><strong>Notes:</strong> ${esc(inv.notes)}</div>` : ''}
          </div>
          <div class="inv-totals">
            <div class="inv-tot-line">
              <span>Subtotal (${inv.items.length} items, ${totalQty} qty)</span>
              <strong class="tabular" style="color:#0f172a">${formatINRFixed(inv.subtotal)}</strong>
            </div>
            ${
              inv.discountAmount > 0
                ? `<div class="inv-tot-line" style="color:var(--green)"><span>Discount ${inv.discountType === 'percent' ? `(${inv.discountValue}%)` : ''}</span><strong class="tabular">-${formatINRFixed(inv.discountAmount)}</strong></div>`
                : ''
            }
            <div class="inv-grand">
              <span>GRAND TOTAL</span>
              <span class="tabular">${formatINRFixed(inv.grandTotal)}</span>
            </div>
            ${
              inv.payment.method === 'both'
                ? `<div class="inv-tot-line"><span>Paid via UPI</span><strong class="tabular">${formatINRFixed(inv.payment.upiAmount)}</strong></div>
                   <div class="inv-tot-line"><span>Paid via Cash</span><strong class="tabular">${formatINRFixed(inv.payment.cashAmount)}</strong></div>`
                : ''
            }
          </div>
        </div>

        <div class="inv-footer">
          <div style="max-width:340px">
            <div style="font-size:11.5px;font-weight:700;color:var(--green)">Thank you for your trust!</div>
            <div style="font-size:10.5px;color:#64748b;margin-top:2px;line-height:1.45">${esc(settings.footerNote)}</div>
          </div>
          <div class="inv-sign-wrap">
            <div style="font-size:11.5px;font-weight:700;color:var(--navy)">For ${esc(settings.shopName)}</div>
            <div class="inv-sign-line">Authorized Signatory</div>
          </div>
        </div>
      </div>
      <div class="brand-stripe thick reverse"><div class="s-green"></div><div class="s-navy"></div></div>
    </div>`;
  }

  // Render Header
  function renderHeader() {
    const expCount = getExpiringCount();
    const logo = activeLogoSrc(state.settings.logoDataUrl);
    const tabs = [
      { id: 'billing', label: 'Billing', ic: 'bill', badge: state.cart.length > 0 ? `<span class="nav-badge green">${state.cart.length}</span>` : '', mBadge: state.cart.length > 0 ? `<span class="mnav-badge green">${state.cart.length}</span>` : '' },
      { id: 'inventory', label: 'Medicines', ic: 'pill', badge: expCount > 0 ? `<span class="nav-badge amber">${expCount}</span>` : '', mBadge: expCount > 0 ? `<span class="mnav-badge amber">${expCount}</span>` : '' },
      { id: 'history', label: 'History', ic: 'history', badge: state.invoices.length > 0 ? `<span class="nav-badge slate">${state.invoices.length}</span>` : '', mBadge: '' },
      { id: 'settings', label: 'Settings', ic: 'settings', badge: '', mBadge: '' },
    ];

    document.getElementById('app-header').innerHTML = `
      <div class="brand-stripe"><div class="s-navy"></div><div class="s-green"></div></div>
      <div class="header-inner">
        <button type="button" class="brand-btn" data-action="tab" data-tab="billing">
          <div class="brand-logo-wrap"><img src="${esc(logo)}" alt="${esc(state.settings.shopName)}" /></div>
          <div class="brand-text">
            <div class="brand-name">${esc(state.settings.shopName)}</div>
            <div class="brand-tag">${esc(state.settings.tagline || 'Pharmacy Billing & WhatsApp PDF')}</div>
          </div>
        </button>

        <nav class="desktop-nav">
          ${tabs
            .map(
              (t) => `<button type="button" class="nav-btn ${state.tab === t.id ? 'active' : ''}" data-action="tab" data-tab="${t.id}">
                ${icon(t.ic, 16)}<span>${t.label}</span>${t.badge}
              </button>`,
            )
            .join('')}
        </nav>

        <div class="status-pill"><span class="status-dot"></span>WhatsApp PDF Ready</div>
      </div>

      <nav class="mobile-nav">
        ${tabs
          .map(
            (t) => `<button type="button" class="mnav-btn ${state.tab === t.id ? 'active' : ''}" data-action="tab" data-tab="${t.id}">
              ${icon(t.ic, 17)}<span>${t.label}</span>${t.mBadge}
            </button>`,
          )
          .join('')}
      </nav>
    `;
  }

  // Render Billing Dropdown HTML (called independently to avoid losing input focus)
  function renderSearchDropdownHTML() {
    if (!state.searchOpen) return '';
    const matches = getSearchMatches(state.searchQuery);
    if (matches.length === 0) {
      return `
      <div class="search-dropdown">
        <div class="dd-empty">
          <div style="font-weight:700;color:#334155">No medicine found for &ldquo;${esc(state.searchQuery)}&rdquo;</div>
          <p style="font-size:12px;color:#64748b;margin-top:4px">Add it anytime from the Medicines tab.</p>
          <button type="button" class="btn btn-navy btn-sm" style="margin-top:10px" data-action="tab" data-tab="inventory">
            ${icon('plus', 14)} Add New Medicine
          </button>
        </div>
      </div>`;
    }

    return `
    <div class="search-dropdown">
      <div class="dd-head">
        <span>${state.searchQuery.trim() ? 'Matching Medicines' : 'Quick Select Medicines'}</span>
        <span>Click or press Enter</span>
      </div>
      ${matches
        .map((m, idx) => {
          const exp = getExpiryStatus(m.expDate);
          const inCart = state.cart.find((c) => c.medicineId === m.id);
          return `
          <button type="button" class="dd-item ${idx === state.searchHighlight ? 'highlight' : ''}" data-action="add-med" data-id="${esc(m.id)}" data-idx="${idx}">
            <div style="min-width:0;flex:1">
              <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px">
                <span class="dd-name">${esc(m.name)}</span>
                ${inCart ? `<span class="badge solid-navy">In bill: ${inCart.quantity}</span>` : ''}
                ${exp.status === 'expired' ? `<span class="badge red">${icon('alert', 11)} Expired</span>` : ''}
                ${exp.status === 'expiring-soon' ? `<span class="badge amber">${esc(exp.label)}</span>` : ''}
              </div>
              <div class="dd-meta">
                <span>MFG: ${esc(formatDateShort(m.mfgDate))}</span>
                <span class="${exp.status === 'expired' ? 'exp-red' : exp.status === 'expiring-soon' ? 'exp-amber' : ''}">EXP: ${esc(formatDateShort(m.expDate))}</span>
                ${m.unit ? `<span>${esc(m.unit)}</span>` : ''}
                ${typeof m.stock === 'number' ? `<span>Stock: ${m.stock}</span>` : ''}
              </div>
            </div>
            <div class="dd-right">
              <span class="dd-price">${formatINR(m.price)}</span>
              <span class="dd-plus">${icon('plus', 15)}</span>
            </div>
          </button>`;
        })
        .join('')}
    </div>`;
  }

  function updateSearchDropdownOnly() {
    const slot = document.getElementById('search-dropdown-slot');
    if (slot) slot.innerHTML = renderSearchDropdownHTML();
  }

  // Render Billing Tab
  function renderBillingView() {
    const { subtotal, discountAmount, grandTotal, totalQty } = getBillTotals();
    const phoneInvalid = state.customerPhone.trim().length > 0 && !isValidPhone(state.customerPhone);
    const phoneValid = normalizePhone(state.customerPhone).length === 10 && !phoneInvalid;

    const quickChips = state.medicines
      .slice(0, 6)
      .map(
        (m) => `<button type="button" class="quick-chip" data-action="add-med" data-id="${esc(m.id)}">
          <span style="color:var(--green);display:flex">${icon('plus', 12)}</span>
          <span class="qc-name">${esc(m.name)}</span>
          <span class="qc-price">${formatINR(m.price)}</span>
        </button>`,
      )
      .join('');

    const cartRows = state.cart
      .map((item, idx) => {
        const exp = getExpiryStatus(item.expDate);
        return `
        <tr>
          <td class="ta-center tabular" style="color:#94a3b8;font-size:12px">${idx + 1}</td>
          <td>
            <div class="item-title">${esc(item.name)}</div>
            <div class="item-sub">
              <span>MFG: ${esc(formatDateShort(item.mfgDate))}</span>
              <span class="${exp.status === 'expired' ? 'exp-red' : exp.status === 'expiring-soon' ? 'exp-amber' : ''}">EXP: ${esc(formatDateShort(item.expDate))}</span>
              ${item.batchNo ? `<span>Batch: ${esc(item.batchNo)}</span>` : ''}
            </div>
          </td>
          <td class="ta-right tabular" style="color:#334155;font-weight:500">${formatINRFixed(item.unitPrice)}</td>
          <td class="ta-center">
            <div class="qty-stepper">
              <button type="button" class="qty-btn" data-action="qty-dec" data-id="${esc(item.medicineId)}">${icon('minus', 13)}</button>
              <input type="number" min="1" class="qty-input" data-action="qty-input" data-id="${esc(item.medicineId)}" value="${item.quantity}" />
              <button type="button" class="qty-btn" data-action="qty-inc" data-id="${esc(item.medicineId)}">${icon('plus', 13)}</button>
            </div>
          </td>
          <td class="ta-right tabular" style="font-weight:700;color:var(--navy)">${formatINRFixed(item.lineTotal)}</td>
          <td class="ta-center">
            <button type="button" class="icon-btn red" data-action="rm-item" data-id="${esc(item.medicineId)}" title="Remove">${icon('trash', 15)}</button>
          </td>
        </tr>`;
      })
      .join('');

    return `
    <div class="billing-grid">
      <div class="stack-16">
        <!-- Search Bar Card -->
        <div class="card card-pad">
          <div class="search-head">
            <label for="med-search-input" class="font-display" style="font-size:14px;font-weight:800;color:var(--navy)">Search &amp; Add Medicine</label>
            <span class="search-hint">Press <kbd>/</kbd> to search &bull; <kbd>Enter</kbd> to add</span>
          </div>
          <div class="search-wrap" id="search-box-wrap">
            <span class="search-icon">${icon('search', 19)}</span>
            <input
              id="med-search-input"
              type="text"
              autocomplete="off"
              class="search-input"
              value="${esc(state.searchQuery)}"
              placeholder="Type medicine name (e.g. Paracetamol, Dolo, Pan 40, Syrup...)"
            />
            <div id="search-dropdown-slot">${renderSearchDropdownHTML()}</div>
          </div>
          ${state.medicines.length > 0 ? `<div class="quick-row"><span class="quick-label">Quick add:</span>${quickChips}</div>` : ''}
        </div>

        <!-- Bill Items Card -->
        <div class="card card-overflow">
          <div class="card-head">
            <div class="card-title">
              ${icon('bag', 16)} Current Bill Items
              ${state.cart.length > 0 ? `<span class="badge navy">${state.cart.length} item${state.cart.length > 1 ? 's' : ''} &bull; ${totalQty} qty</span>` : ''}
            </div>
            ${state.cart.length > 0 ? `<button type="button" class="btn-link-red" data-action="clear-cart">Clear All</button>` : ''}
          </div>
          ${
            state.cart.length === 0
              ? `<div class="empty-state">
                  <div class="empty-icon">${icon('search', 22)}</div>
                  <div class="empty-title">No medicines added yet</div>
                  <p class="empty-sub">Type a medicine name in the search bar above or tap a quick-add pill to start building the customer's bill.</p>
                 </div>`
              : `<div class="table-wrap">
                  <table class="data-table min-bill">
                    <thead>
                      <tr>
                        <th class="ta-center" style="width:36px">#</th>
                        <th>Medicine &amp; Dates</th>
                        <th class="ta-right" style="width:88px">Price</th>
                        <th class="ta-center" style="width:120px">Qty</th>
                        <th class="ta-right" style="width:100px">Amount</th>
                        <th style="width:44px"></th>
                      </tr>
                    </thead>
                    <tbody>${cartRows}</tbody>
                  </table>
                 </div>`
          }
        </div>
      </div>

      <!-- Right Customer & Summary Column -->
      <div class="sticky-col stack-16">
        <div class="card card-pad">
          <div class="card-title" style="margin-bottom:12px">${icon('user', 16)} Customer Details</div>
          <div class="field">
            <label class="label">Customer Name</label>
            <input type="text" id="cust-name-input" class="input" value="${esc(state.customerName)}" placeholder="e.g. Rahul Sharma (optional)" />
          </div>
          <div class="field">
            <label class="label">
              <span>WhatsApp Mobile Number</span>
              <span id="phone-valid-badge" style="color:var(--green);font-size:11px;font-weight:700">${phoneValid ? 'Valid ✓' : ''}</span>
            </label>
            <div class="phone-group ${phoneInvalid ? 'invalid' : ''}" id="billing-phone-group">
              <span class="phone-prefix">+91</span>
              <input type="tel" inputmode="numeric" id="cust-phone-input" value="${esc(state.customerPhone)}" placeholder="10-digit WhatsApp no." />
            </div>
            <div id="phone-error-slot" class="error-text ${phoneInvalid ? '' : 'hidden'}">Enter a valid 10-digit Indian mobile number (starts with 6–9).</div>
          </div>

          <button type="button" class="collapse-btn" data-action="toggle-opt-meta">
            <span>Doctor Name / Bill Note (Optional)</span>
            ${icon(state.showOptionalMeta ? 'chevUp' : 'chevDown', 14)}
          </button>
          ${
            state.showOptionalMeta
              ? `<div style="margin-top:8px" class="stack-16">
                  <input type="text" id="doctor-input" class="input" value="${esc(state.doctorName)}" placeholder="Prescribed by (e.g. Dr. Verma)" />
                  <textarea id="notes-input" rows="2" class="textarea" placeholder="Dosage / special instructions note">${esc(state.notes)}</textarea>
                 </div>`
              : ''
          }
        </div>

        <div class="card card-overflow">
          <div class="brand-stripe"><div class="s-navy"></div><div class="s-green"></div></div>
          <div class="card-pad stack-16" style="gap:12px">
            <div class="summary-row">
              <span>Subtotal (${totalQty} qty)</span>
              <strong class="tabular" style="color:var(--text)">${formatINRFixed(subtotal)}</strong>
            </div>

            <div class="summary-row">
              <span>Discount</span>
              <div class="disc-controls">
                <div class="seg-toggle">
                  <button type="button" class="seg-btn ${state.discountType === 'percent' ? 'active' : ''}" data-action="disc-type" data-val="percent">%</button>
                  <button type="button" class="seg-btn ${state.discountType === 'flat' ? 'active' : ''}" data-action="disc-type" data-val="flat">₹</button>
                </div>
                <input type="number" min="0" step="0.01" id="disc-val-input" class="input disc-input tabular" value="${state.discountValue === 0 ? '' : state.discountValue}" placeholder="0" />
              </div>
            </div>

            ${discountAmount > 0 ? `<div class="summary-row" style="font-size:12px;font-weight:700;color:var(--green)"><span>Discount Applied</span><span class="tabular">-${formatINRFixed(discountAmount)}</span></div>` : ''}

            <div class="summary-divider">
              <div class="grand-row">
                <span class="grand-label">Grand Total</span>
                <span class="grand-value">${formatINRFixed(grandTotal)}</span>
              </div>
            </div>

            <button type="button" id="proceed-pay-btn" class="btn btn-green btn-lg btn-full" data-action="open-payment" ${state.cart.length === 0 || phoneInvalid ? 'disabled' : ''}>
              <span>Complete Billing &amp; Pay</span>
              ${icon('arrowRight', 16)}
            </button>
            <p style="text-align:center;font-size:11px;color:#64748b">
              Choose <strong>UPI</strong>, <strong>Cash</strong>, or <strong>UPI &amp; Cash Both</strong> in the next step.
            </p>
          </div>
        </div>
      </div>
    </div>`;
  }

  // Render Inventory Tab
  function renderInventoryView() {
    let valid = 0, soon = 0, expired = 0;
    state.medicines.forEach((m) => {
      const s = getExpiryStatus(m.expDate).status;
      if (s === 'expired') expired++;
      else if (s === 'expiring-soon') soon++;
      else valid++;
    });

    const q = state.invSearch.trim().toLowerCase();
    const filtered = state.medicines
      .filter((m) => {
        if (state.invFilter !== 'all' && getExpiryStatus(m.expDate).status !== state.invFilter) return false;
        if (!q) return true;
        return `${m.name} ${m.batchNo || ''} ${m.category || ''}`.toLowerCase().includes(q);
      })
      .sort((a, b) => a.name.localeCompare(b.name));

    const rows = filtered
      .map((m) => {
        const exp = getExpiryStatus(m.expDate);
        const confirm = state.invDeleteId === m.id;
        return `
        <tr>
          <td>
            <div class="item-title">${esc(m.name)}</div>
            <div class="item-sub">
              ${m.category ? `<span class="badge slate">${esc(m.category)}</span>` : ''}
              ${m.unit ? `<span>${esc(m.unit)}</span>` : ''}
              ${m.batchNo ? `<span>Batch: ${esc(m.batchNo)}</span>` : ''}
            </div>
          </td>
          <td class="ta-right tabular" style="font-weight:700;color:var(--navy)">${formatINRFixed(m.price)}</td>
          <td class="ta-center tabular" style="font-size:12.5px;color:#475569">${esc(formatDateShort(m.mfgDate))}</td>
          <td class="ta-center tabular ${exp.status === 'expired' ? 'exp-red' : exp.status === 'expiring-soon' ? 'exp-amber' : ''}" style="font-size:12.5px">${esc(formatDateShort(m.expDate))}</td>
          <td class="ta-center">
            ${
              exp.status === 'expired'
                ? `<span class="badge red">${icon('alert', 11)} Expired</span>`
                : exp.status === 'expiring-soon'
                  ? `<span class="badge amber">${esc(exp.label)}</span>`
                  : `<span class="badge green">Good</span>`
            }
          </td>
          <td class="ta-center tabular" style="font-weight:600;color:#334155">${typeof m.stock === 'number' ? m.stock : '—'}</td>
          <td class="ta-right">
            ${
              confirm
                ? `<div style="display:inline-flex;gap:5px">
                    <button type="button" class="btn btn-danger btn-sm" data-action="inv-del-confirm" data-id="${esc(m.id)}">Delete</button>
                    <button type="button" class="btn btn-outline btn-sm" data-action="inv-del-cancel">Cancel</button>
                   </div>`
                : `<div style="display:inline-flex;gap:2px">
                    <button type="button" class="icon-btn navy" data-action="edit-med" data-id="${esc(m.id)}" title="Edit">${icon('edit', 15)}</button>
                    <button type="button" class="icon-btn red" data-action="inv-del-ask" data-id="${esc(m.id)}" title="Delete">${icon('trash', 15)}</button>
                   </div>`
            }
          </td>
        </tr>`;
      })
      .join('');

    return `
    <div class="stack-20">
      <div class="page-head" style="margin-bottom:0">
        <div>
          <h1 class="page-title">Medicines Inventory</h1>
          <p class="page-sub">Add, edit, or manage medicine prices, manufacturing dates, and expiry dates.</p>
        </div>
        <button type="button" class="btn btn-green" data-action="new-med">${icon('plus', 16)} Add Medicine</button>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card"><div class="kpi-label">Total Medicines</div><div class="kpi-value">${state.medicines.length}</div></div>
        <div class="kpi-card green"><div class="kpi-label">Good Stock</div><div class="kpi-value">${valid}</div></div>
        <div class="kpi-card amber"><div class="kpi-label">Expiring ≤ 90d</div><div class="kpi-value">${soon}</div></div>
        <div class="kpi-card red"><div class="kpi-label">Expired</div><div class="kpi-value">${expired}</div></div>
      </div>

      <div class="card filter-bar">
        <div class="filter-search">
          <span class="search-icon" style="left:11px;color:#94a3b8">${icon('search', 16)}</span>
          <input type="text" id="inv-search-input" value="${esc(state.invSearch)}" placeholder="Filter by name, batch number, or category..." />
        </div>
        <div class="filter-chips">
          ${[
            ['all', `All (${state.medicines.length})`],
            ['valid', `Good (${valid})`],
            ['expiring-soon', `Expiring (${soon})`],
            ['expired', `Expired (${expired})`],
          ]
            .map(([id, lbl]) => `<button type="button" class="chip-btn ${state.invFilter === id ? 'active' : ''}" data-action="inv-filter" data-val="${id}">${lbl}</button>`)
            .join('')}
        </div>
      </div>

      <div class="card card-overflow">
        ${
          filtered.length === 0
            ? `<div class="empty-state">
                <div class="empty-icon" style="background:#f1f5f9;color:#94a3b8">${icon('pill', 22)}</div>
                <div class="empty-title">No matching medicines</div>
                <p class="empty-sub">Try a different filter or click "Add Medicine" to add a new item.</p>
               </div>`
            : `<div class="table-wrap">
                <table class="data-table min-inv">
                  <thead>
                    <tr>
                      <th>Medicine Name</th>
                      <th class="ta-right">Price (MRP)</th>
                      <th class="ta-center">MFG Date</th>
                      <th class="ta-center">EXP Date</th>
                      <th class="ta-center">Status</th>
                      <th class="ta-center">Stock</th>
                      <th class="ta-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>${rows}</tbody>
                </table>
               </div>`
        }
      </div>
    </div>`;
  }

  // Render History Tab
  function renderHistoryView() {
    const today = new Date();
    const ranged =
      state.histRange === 'today'
        ? state.invoices.filter((inv) => isSameDay(inv.createdAt, today))
        : state.invoices;

    let total = 0, upi = 0, cash = 0;
    ranged.forEach((inv) => {
      total += inv.grandTotal || 0;
      upi += inv.payment.upiAmount || 0;
      cash += inv.payment.cashAmount || 0;
    });

    const q = state.histSearch.trim().toLowerCase();
    const filtered = ranged.filter((inv) => {
      if (state.histMethod !== 'all' && inv.payment.method !== state.histMethod) return false;
      if (!q) return true;
      return `${inv.invoiceNumber} ${inv.customerName} ${inv.customerPhone}`.toLowerCase().includes(q);
    });

    const rows = filtered
      .map((inv) => {
        const confirm = state.histDeleteId === inv.id;
        const badgeCls = inv.payment.method === 'upi' ? 'sky' : inv.payment.method === 'cash' ? 'green' : 'indigo';
        return `
        <tr>
          <td>
            <div class="tabular" style="font-weight:700;color:var(--navy)">${esc(inv.invoiceNumber)}</div>
            <div style="font-size:11px;color:#64748b">${esc(formatDateTime(inv.createdAt))}</div>
          </td>
          <td>
            <div style="font-weight:600;color:var(--text)">${esc(inv.customerName || 'Walk-in Customer')}</div>
            <div class="tabular" style="font-size:12px;color:#64748b">${inv.customerPhone ? `+91 ${esc(inv.customerPhone)}` : 'No phone'}</div>
          </td>
          <td class="ta-center tabular" style="font-weight:600">${inv.items.length}</td>
          <td>
            <span class="badge ${badgeCls}">${getPayLabel(inv.payment.method)}</span>
            ${inv.payment.method === 'both' ? `<div class="tabular" style="font-size:11px;color:#64748b;margin-top:2px">UPI ${formatINRFixed(inv.payment.upiAmount)} + Cash ${formatINRFixed(inv.payment.cashAmount)}</div>` : ''}
          </td>
          <td class="ta-right tabular" style="font-weight:800;color:var(--navy)">${formatINRFixed(inv.grandTotal)}</td>
          <td class="ta-right">
            ${
              confirm
                ? `<div style="display:inline-flex;gap:5px">
                    <button type="button" class="btn btn-danger btn-sm" data-action="hist-del-confirm" data-id="${esc(inv.id)}">Delete</button>
                    <button type="button" class="btn btn-outline btn-sm" data-action="hist-del-cancel">Cancel</button>
                   </div>`
                : `<div style="display:inline-flex;gap:2px">
                    <button type="button" class="icon-btn navy" data-action="view-inv" data-id="${esc(inv.id)}" title="View Bill">${icon('eye', 15)}</button>
                    <button type="button" class="icon-btn whatsapp" data-action="wa-inv" data-id="${esc(inv.id)}" title="Send PDF on WhatsApp">${icon('whatsapp', 15)}</button>
                    <button type="button" class="icon-btn navy" data-action="dl-inv" data-id="${esc(inv.id)}" title="Download PDF">${icon('download', 15)}</button>
                    <button type="button" class="icon-btn red" data-action="hist-del-ask" data-id="${esc(inv.id)}" title="Delete">${icon('trash', 15)}</button>
                   </div>`
            }
          </td>
        </tr>`;
      })
      .join('');

    return `
    <div class="stack-20">
      <div class="page-head" style="margin-bottom:0">
        <div>
          <h1 class="page-title">Bill History &amp; Collections</h1>
          <p class="page-sub">Review past bills, track Cash vs UPI totals, and re-send PDFs on WhatsApp anytime.</p>
        </div>
        <div class="seg-toggle" style="background:#fff;padding:4px">
          <button type="button" class="seg-btn ${state.histRange === 'today' ? 'active' : ''}" data-action="hist-range" data-val="today" style="padding:7px 14px">Today</button>
          <button type="button" class="seg-btn ${state.histRange === 'all' ? 'active' : ''}" data-action="hist-range" data-val="all" style="padding:7px 14px">All Time</button>
        </div>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card"><div class="kpi-label">Total Bills</div><div class="kpi-value">${ranged.length}</div></div>
        <div class="kpi-card navy"><div class="kpi-label">Total Sales</div><div class="kpi-value" style="font-size:20px">${formatINRFixed(total)}</div></div>
        <div class="kpi-card sky"><div class="kpi-label">UPI Collected</div><div class="kpi-value" style="font-size:20px">${formatINRFixed(upi)}</div></div>
        <div class="kpi-card green"><div class="kpi-label">Cash Collected</div><div class="kpi-value" style="font-size:20px">${formatINRFixed(cash)}</div></div>
      </div>

      <div class="card filter-bar">
        <div class="filter-search">
          <span class="search-icon" style="left:11px;color:#94a3b8">${icon('search', 16)}</span>
          <input type="text" id="hist-search-input" value="${esc(state.histSearch)}" placeholder="Search by invoice #, customer name, or phone..." />
        </div>
        <div class="filter-chips">
          ${[['all', 'All Modes'], ['upi', 'UPI'], ['cash', 'Cash'], ['both', 'UPI & Cash']]
            .map(([id, lbl]) => `<button type="button" class="chip-btn ${state.histMethod === id ? 'active' : ''}" data-action="hist-method" data-val="${id}">${lbl}</button>`)
            .join('')}
        </div>
      </div>

      <div class="card card-overflow">
        ${
          filtered.length === 0
            ? `<div class="empty-state">
                <div class="empty-icon">${icon('history', 22)}</div>
                <div class="empty-title">${state.invoices.length === 0 ? 'No bills generated yet' : 'No bills match your filter'}</div>
                <p class="empty-sub">${state.invoices.length === 0 ? 'Complete your first customer bill to see it here and share PDFs on WhatsApp.' : 'Try switching to All Time or clearing your search.'}</p>
                ${state.invoices.length === 0 ? `<button type="button" class="btn btn-green btn-sm" style="margin-top:12px" data-action="tab" data-tab="billing">${icon('plus', 14)} Create First Bill</button>` : ''}
               </div>`
            : `<div class="table-wrap">
                <table class="data-table min-hist">
                  <thead>
                    <tr>
                      <th>Invoice</th>
                      <th>Customer</th>
                      <th class="ta-center">Items</th>
                      <th>Payment Mode</th>
                      <th class="ta-right">Amount</th>
                      <th class="ta-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>${rows}</tbody>
                </table>
               </div>`
        }
      </div>
    </div>`;
  }

  // Render Settings Tab
  function makeSamplePreviewInvoice(d) {
    return {
      id: 'preview',
      invoiceNumber: `${d.invoicePrefix || 'PMC'}-2026-0001`,
      createdAt: state.settingsPreviewIso,
      customerName: 'Rahul Sharma',
      customerPhone: '9876543210',
      items: [
        { medicineId: 'p1', name: 'Dolo 650mg Tablet', unit: 'Strip of 15', mfgDate: '2026-04-05', expDate: '2028-03-31', unitPrice: 35, quantity: 2, lineTotal: 70 },
        { medicineId: 'p2', name: 'Cetirizine 10mg Tablet', unit: 'Strip of 10', mfgDate: '2025-11-20', expDate: '2027-10-31', unitPrice: 22, quantity: 1, lineTotal: 22 },
      ],
      subtotal: 92, discountType: 'flat', discountValue: 0, discountAmount: 0, grandTotal: 92,
      payment: { method: 'both', upiAmount: 50, cashAmount: 42 },
    };
  }

  function renderSettingsView() {
    const d = state.settingsDraft;
    return `
    <div class="stack-20">
      <div>
        <h1 class="page-title">Shop Settings &amp; PDF Branding</h1>
        <p class="page-sub">Customize your shop name, logo, watermark strength, address, and UPI ID for bills.</p>
      </div>

      <div class="settings-grid">
        <div class="stack-16">
          <form id="settings-form" class="card card-pad stack-16" style="gap:14px">
            <h2 class="card-title">Logo &amp; Shop Identity</h2>

            <div class="logo-setting-box">
              <div class="logo-preview-circle"><img src="${esc(activeLogoSrc(d.logoDataUrl))}" alt="Shop logo" /></div>
              <div style="display:flex;flex-direction:column;gap:8px;flex:1;min-width:200px">
                <div style="font-size:12px;font-weight:600;color:#334155">Used in website header, bill PDF header &amp; centered PDF watermark</div>
                <div class="flex-wrap-gap">
                  <input type="file" id="logo-file-input" accept="image/*" class="hidden" />
                  <button type="button" class="btn btn-outline-navy btn-sm" data-action="trigger-logo-upload">${icon('upload', 14)} Change Logo</button>
                  ${d.logoDataUrl ? `<button type="button" class="btn btn-outline btn-sm" data-action="reset-logo">${icon('reset', 14)} Reset PMC Logo</button>` : ''}
                </div>
              </div>
            </div>

            <div class="form-grid-2">
              <div class="field"><label class="label">Medical Shop Name</label><input type="text" required id="set-shopName" class="input" value="${esc(d.shopName)}" /></div>
              <div class="field"><label class="label muted">Tagline</label><input type="text" id="set-tagline" class="input" value="${esc(d.tagline)}" placeholder="Pharmacy & General Healthcare" /></div>
            </div>

            <div class="field"><label class="label muted">Shop Address</label><textarea id="set-address" rows="2" class="textarea">${esc(d.address)}</textarea></div>

            <div class="form-grid-2">
              <div class="field"><label class="label muted">Shop Phone / WhatsApp</label><input type="tel" id="set-phone" class="input tabular" value="${esc(d.phone)}" placeholder="9876543210" /></div>
              <div class="field"><label class="label muted">Email (Optional)</label><input type="email" id="set-email" class="input" value="${esc(d.email)}" placeholder="contact@prathammedical.in" /></div>
            </div>

            <div class="form-grid-3">
              <div class="field"><label class="label muted">Drug License (DL No.)</label><input type="text" id="set-dl" class="input" value="${esc(d.dlNumber)}" placeholder="Optional" /></div>
              <div class="field"><label class="label muted">GSTIN (Optional)</label><input type="text" id="set-gstin" class="input" value="${esc(d.gstin)}" placeholder="Optional" /></div>
              <div class="field"><label class="label muted">Invoice Prefix</label><input type="text" id="set-prefix" class="input" style="text-transform:uppercase" value="${esc(d.invoicePrefix)}" placeholder="PMC" /></div>
            </div>

            <div class="upi-setting-box">
              <label class="label" style="color:var(--navy)">UPI ID (For Live Payment QR Code)</label>
              <input type="text" id="set-upi" class="input" value="${esc(d.upiId)}" placeholder="e.g. prathammedical@upi or 9876543210@ybl" />
              <div style="font-size:11px;color:#475569;margin-top:5px">When set, a scannable UPI QR code appears during checkout for <strong>UPI</strong> and <strong>UPI &amp; Cash Both</strong> payments!</div>
            </div>

            <div class="field">
              <div class="label">
                <span>PDF Logo Watermark Opacity</span>
                <span class="badge navy tabular" id="wm-opacity-label">${Math.round(d.watermarkOpacity * 100)}%</span>
              </div>
              <input type="range" id="set-wm-opacity" class="range-input" min="0.04" max="0.22" step="0.01" value="${d.watermarkOpacity}" />
              <div class="range-ticks"><span>Subtle (4%)</span><span>Balanced (9%)</span><span>Bold (22%)</span></div>
            </div>

            <div class="field"><label class="label muted">Bill Footer Thank-You Message</label><textarea id="set-footer" rows="2" class="textarea">${esc(d.footerNote)}</textarea></div>

            <div style="display:flex;justify-content:flex-end">
              <button type="submit" class="btn btn-green">${icon('save', 15)} Save Settings</button>
            </div>
          </form>

          <div class="card card-pad stack-16" style="gap:10px">
            <h2 class="card-title">Backup &amp; Data Safety</h2>
            <p style="font-size:12px;color:#64748b">All medicines, bills, and shop settings are saved automatically in your browser. Export a backup file anytime to move data between devices.</p>
            <div class="flex-wrap-gap">
              <button type="button" class="btn btn-outline-navy btn-sm" data-action="export-backup">${icon('download', 14)} Export Backup JSON</button>
              <input type="file" id="import-backup-input" accept="application/json" class="hidden" />
              <button type="button" class="btn btn-outline btn-sm" data-action="trigger-import">${icon('upload', 14)} Restore Backup</button>
              <button type="button" class="btn btn-outline-amber btn-sm" data-action="reset-samples">${icon('reset', 14)} Restore Sample Medicines</button>
            </div>
          </div>
        </div>

        <div class="sticky-col">
          <div style="font-size:11.5px;font-weight:700;color:var(--navy);text-transform:uppercase;margin-bottom:8px">Live Bill &amp; Watermark Preview</div>
          <div id="settings-preview-slot">${renderInvoicePaperHTML(makeSamplePreviewInvoice(d), d, { compact: true })}</div>
        </div>
      </div>
    </div>`;
  }

  // Render Payment Modal
  function renderPaymentModal() {
    const root = document.getElementById('payment-modal-root');
    const pm = state.paymentModal;
    if (!pm) {
      root.innerHTML = '';
      return;
    }

    const { grandTotal } = getBillTotals();
    const upiVal = round2(Number.parseFloat(pm.upiInput) || 0);
    const cashVal = round2(Number.parseFloat(pm.cashInput) || 0);
    const cashRecv = Number.parseFloat(pm.cashReceived) || 0;
    const changeRet = round2(Math.max(0, cashRecv - grandTotal));
    const splitSum = round2(upiVal + cashVal);
    const splitDiff = round2(grandTotal - splitSum);
    const qrAmount = pm.method === 'upi' ? grandTotal : pm.method === 'both' ? upiVal : 0;
    const qrUrl = pm.method !== 'cash' ? makeUpiQrDataUrl(state.settings.upiId, state.settings.shopName, qrAmount) : '';

    const presets = [grandTotal, Math.ceil(grandTotal / 100) * 100, Math.ceil(grandTotal / 500) * 500]
      .filter((v, i, a) => v >= grandTotal && a.indexOf(v) === i)
      .slice(0, 3);

    let panelHtml = '';
    if (pm.method === 'upi') {
      panelHtml = state.settings.upiId.trim()
        ? `<div class="pay-panel">
            <div class="qr-row">
              ${qrUrl ? `<div class="qr-frame"><img src="${qrUrl}" alt="UPI QR" /></div>` : ''}
              <div style="flex:1;width:100%">
                <div style="font-size:12.5px;font-weight:700;color:var(--navy)">Scan to pay ${formatINRFixed(grandTotal)}</div>
                <div style="margin-top:5px;background:#fff;border:1px solid var(--border);border-radius:7px;padding:6px 10px;font-size:12px;font-weight:600;color:#334155">UPI ID: ${esc(state.settings.upiId)}</div>
                <div class="field" style="margin-top:10px">
                  <label class="label muted">UTR / Transaction Ref (Optional)</label>
                  <input type="text" id="pm-upi-ref" class="input" value="${esc(pm.upiRef)}" placeholder="e.g. 435612349876" />
                </div>
              </div>
            </div>
          </div>`
        : `<div class="pay-panel">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:10px">
              <div>
                <div style="font-size:13.5px;font-weight:700;color:#1e293b">Collect ${formatINRFixed(grandTotal)} via UPI</div>
                <div style="font-size:11.5px;color:#64748b;margin-top:2px">Add your UPI ID in Settings to show a live scannable QR code here.</div>
              </div>
              <button type="button" class="btn btn-outline-navy btn-sm" data-action="pm-go-settings">Set UPI ID</button>
            </div>
            <label class="label muted">UTR / Reference Note (Optional)</label>
            <input type="text" id="pm-upi-ref" class="input" value="${esc(pm.upiRef)}" placeholder="e.g. Paid via PhonePe" />
          </div>`;
    } else if (pm.method === 'cash') {
      panelHtml = `<div class="pay-panel">
        <div class="form-grid-2">
          <div>
            <label class="label">Cash Received (₹)</label>
            <input type="number" min="0" step="0.01" id="pm-cash-recv" class="input bold tabular" value="${esc(pm.cashReceived)}" />
            <div class="preset-row">
              ${presets.map((p) => `<button type="button" class="preset-btn tabular" data-action="pm-cash-preset" data-val="${p}">₹${p}</button>`).join('')}
            </div>
          </div>
          <div class="change-box">
            <div style="font-size:11px;font-weight:700;color:#64748b;text-transform:uppercase">Change to Return</div>
            <div id="pm-change-val" class="font-display tabular" style="font-size:24px;font-weight:800;color:var(--green);margin-top:3px">${formatINRFixed(changeRet)}</div>
          </div>
        </div>
      </div>`;
    } else {
      const ok = Math.abs(splitDiff) <= 0.01 && upiVal > 0 && cashVal > 0;
      panelHtml = `<div class="pay-panel">
        <div class="form-grid-2">
          <div>
            <label class="label" style="color:var(--navy)">UPI Amount (₹)</label>
            <input type="number" min="0" max="${grandTotal}" step="0.01" id="pm-split-upi" class="input bold tabular" value="${esc(pm.upiInput)}" />
          </div>
          <div>
            <label class="label" style="color:var(--green)">Cash Amount (₹)</label>
            <input type="number" min="0" max="${grandTotal}" step="0.01" id="pm-split-cash" class="input bold tabular" value="${esc(pm.cashInput)}" />
          </div>
        </div>
        <div id="pm-split-status" class="split-status ${ok ? 'ok' : 'warn'}">
          <span>UPI + Cash = ${formatINRFixed(splitSum)}</span>
          <span>${Math.abs(splitDiff) <= 0.01 ? 'Exact match' : splitDiff > 0 ? `Remaining: ${formatINRFixed(splitDiff)}` : `Exceeds by: ${formatINRFixed(Math.abs(splitDiff))}`}</span>
        </div>
        <div id="pm-split-qr-slot">
          ${
            state.settings.upiId.trim() && qrUrl && upiVal > 0
              ? `<div style="display:flex;align-items:center;gap:12px;margin-top:10px;background:#fff;border:1px solid var(--border);border-radius:10px;padding:8px">
                  <div class="qr-frame sm"><img src="${qrUrl}" alt="Split UPI QR" /></div>
                  <div style="font-size:12px">
                    <div style="font-weight:700;color:var(--navy)">Scan QR for UPI part: ${formatINRFixed(upiVal)}</div>
                    <div style="color:#64748b">UPI ID: ${esc(state.settings.upiId)}</div>
                    <div style="color:#334155;margin-top:2px">Collect remaining <strong>${formatINRFixed(cashVal)}</strong> in cash.</div>
                  </div>
                </div>`
              : ''
          }
        </div>
        <div class="field" style="margin-top:10px">
          <label class="label muted">UPI Reference Note (Optional)</label>
          <input type="text" id="pm-upi-ref" class="input" value="${esc(pm.upiRef)}" placeholder="Optional UTR / transaction ID" />
        </div>
      </div>`;
    }

    root.innerHTML = `
    <div class="modal-backdrop" role="dialog" aria-modal="true">
      <div class="modal-box">
        <div class="brand-stripe thick"><div class="s-navy"></div><div class="s-green"></div></div>
        <div class="modal-head">
          <div>
            <h3 class="modal-title">Complete Payment</h3>
            <p class="modal-sub">${esc(state.customerName || 'Walk-in Customer')}${normalizePhone(state.customerPhone) ? ` &bull; +91 ${normalizePhone(state.customerPhone)}` : ''}</p>
          </div>
          <button type="button" class="icon-btn" data-action="pm-close" aria-label="Close">${icon('close', 19)}</button>
        </div>

        <div class="modal-body">
          <div class="pay-hero">
            <div>
              <div class="pay-hero-label">Total Payable Amount</div>
              <div style="font-size:11px;color:#64748b">Select how the customer is paying</div>
            </div>
            <div class="pay-hero-amt">${formatINRFixed(grandTotal)}</div>
          </div>

          <div class="pay-options">
            ${[
              ['upi', 'UPI', 'GPay / PhonePe / Paytm', 'phone'],
              ['cash', 'Cash', 'Pay in cash & change', 'cash'],
              ['both', 'UPI &amp; Cash', 'Split between both', 'split'],
            ]
              .map(
                ([id, t, sub, ic]) => `<button type="button" class="pay-opt ${pm.method === id ? 'selected' : ''}" data-action="pm-method" data-val="${id}">
                  ${pm.method === id ? `<span class="pay-opt-check">${icon('check', 16)}</span>` : ''}
                  <span class="pay-opt-icon">${icon(ic, 20)}</span>
                  <span class="pay-opt-title">${t}</span>
                  <span class="pay-opt-sub">${sub}</span>
                </button>`,
              )
              .join('')}
          </div>

          ${panelHtml}
          <div id="pm-error-slot">${pm.error ? `<div class="error-box">${esc(pm.error)}</div>` : ''}</div>
        </div>

        <div class="modal-foot">
          <button type="button" class="btn btn-outline" data-action="pm-close">Back to Bill</button>
          <button type="button" class="btn btn-green" data-action="pm-confirm">${icon('check', 16)} Confirm Payment &amp; Generate PDF</button>
        </div>
      </div>
    </div>`;
  }

  // Render Bill Complete / WhatsApp PDF Modal
  function renderBillModal() {
    const root = document.getElementById('bill-modal-root');
    const bm = state.billModal;
    if (!bm) {
      root.innerHTML = '';
      return;
    }
    const inv = bm.invoice;

    root.innerHTML = `
    <div class="modal-backdrop" role="dialog" aria-modal="true">
      <div class="modal-box wide">
        <div class="no-print" style="background:#fff;border-bottom:1px solid var(--border);padding:16px 20px">
          <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px">
            <div style="display:flex;align-items:flex-start;gap:11px">
              <div style="width:40px;height:40px;border-radius:50%;background:var(--green-soft);color:var(--green);display:flex;align-items:center;justify-content:center;flex-shrink:0">
                ${icon('check', 22)}
              </div>
              <div>
                <h3 class="modal-title">${bm.mode === 'completed' ? 'Payment Complete — Bill PDF Ready!' : `Invoice ${esc(inv.invoiceNumber)}`}</h3>
                <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;font-size:12px;color:#475569;margin-top:3px">
                  <strong class="tabular">${formatINRFixed(inv.grandTotal)}</strong>
                  <span>&bull;</span>
                  <span class="badge navy">${getPayLabel(inv.payment.method)}</span>
                  ${inv.payment.method === 'both' ? `<span class="tabular" style="color:#64748b">(UPI ${formatINRFixed(inv.payment.upiAmount)} + Cash ${formatINRFixed(inv.payment.cashAmount)})</span>` : ''}
                </div>
              </div>
            </div>
            <button type="button" class="icon-btn" data-action="bm-close" aria-label="Close">${icon('close', 19)}</button>
          </div>

          <div class="wa-bar">
            <div class="phone-group">
              <span class="phone-prefix">+91</span>
              <input type="tel" inputmode="numeric" id="bm-phone-input" value="${esc(bm.phoneInput)}" placeholder="Customer WhatsApp Number (10 digits)" />
            </div>
            <button type="button" class="btn btn-whatsapp" data-action="bm-whatsapp" ${bm.busy ? 'disabled' : ''}>
              ${icon('whatsapp', 16)} ${bm.busy === 'whatsapp' ? 'Preparing PDF...' : 'Send PDF on WhatsApp'}
            </button>
          </div>

          ${bm.desktopHint ? `<div class="info-box">${esc(bm.desktopHint)}</div>` : ''}

          <div class="modal-actions-row">
            <div class="modal-actions-left">
              <button type="button" class="btn btn-outline-navy btn-sm" data-action="bm-download" ${bm.busy ? 'disabled' : ''}>${icon('download', 14)} ${bm.busy === 'download' ? 'Generating...' : 'Download PDF'}</button>
              <button type="button" class="btn btn-outline btn-sm" data-action="bm-open-pdf" ${bm.busy ? 'disabled' : ''}>${icon('ext', 14)} ${bm.busy === 'preview' ? 'Opening...' : 'Open Actual PDF'}</button>
              <button type="button" class="btn btn-outline btn-sm" data-action="bm-print">${icon('printer', 14)} Print</button>
            </div>
            ${bm.mode === 'completed' ? `<button type="button" class="btn btn-navy btn-sm" data-action="bm-new-bill">${icon('plus', 14)} Start New Bill</button>` : ''}
          </div>
        </div>

        <div style="padding:18px">
          <div class="no-print" style="display:flex;justify-content:space-between;font-size:11px;color:#64748b;margin-bottom:8px;font-weight:500">
            <span>Bill Preview (with shop logo &amp; watermark)</span>
            <span>Actual PDF uses identical watermarked A4 layout</span>
          </div>
          ${renderInvoicePaperHTML(inv, state.settings, { id: 'pmc-printable-invoice' })}
        </div>
      </div>
    </div>`;
  }

  // Render Add / Edit Medicine Modal
  function renderMedicineModal() {
    const root = document.getElementById('medicine-modal-root');
    const mm = state.medModal;
    if (!mm) {
      root.innerHTML = '';
      return;
    }

    root.innerHTML = `
    <div class="modal-backdrop" role="dialog" aria-modal="true">
      <div class="modal-box" style="max-width:520px">
        <div class="brand-stripe thick"><div class="s-navy"></div><div class="s-green"></div></div>
        <div class="modal-head">
          <h3 class="modal-title">${mm.id ? 'Edit Medicine' : 'Add New Medicine'}</h3>
          <button type="button" class="icon-btn" data-action="mm-close" aria-label="Close">${icon('close', 19)}</button>
        </div>
        <form id="med-form" class="modal-body stack-16" style="gap:12px">
          <div class="field">
            <label class="label"><span>Medicine Name <span class="req">*</span></span></label>
            <input type="text" required id="mm-name" class="input" value="${esc(mm.name)}" placeholder="e.g. Paracetamol 500mg Tablet" />
          </div>
          <div class="form-grid-2">
            <div class="field">
              <label class="label"><span>Price / MRP (₹) <span class="req">*</span></span></label>
              <input type="number" required min="0.01" step="0.01" id="mm-price" class="input tabular" style="font-weight:600" value="${esc(mm.price)}" placeholder="e.g. 45.00" />
            </div>
            <div class="field">
              <label class="label muted">Category</label>
              <select id="mm-category" class="select">
                ${CATEGORIES.map((c) => `<option value="${c}" ${mm.category === c ? 'selected' : ''}>${c}</option>`).join('')}
              </select>
            </div>
          </div>
          <div class="form-grid-2">
            <div class="field">
              <label class="label"><span>Manufacturing Date (MFG) <span class="req">*</span></span></label>
              <input type="date" required id="mm-mfg" class="input" value="${esc(mm.mfgDate)}" />
            </div>
            <div class="field">
              <label class="label"><span>Expiry Date (EXP) <span class="req">*</span></span></label>
              <input type="date" required id="mm-exp" class="input" value="${esc(mm.expDate)}" />
            </div>
          </div>

          <div style="border-top:1px solid #f1f5f9;padding-top:10px">
            <div style="font-size:10.5px;font-weight:700;color:#94a3b8;text-transform:uppercase;margin-bottom:8px">Optional Details</div>
            <div class="form-grid-3">
              <div class="field"><label class="label muted">Batch No.</label><input type="text" id="mm-batch" class="input" value="${esc(mm.batchNo)}" placeholder="PCM2603" /></div>
              <div class="field"><label class="label muted">Unit / Pack</label><input type="text" id="mm-unit" class="input" value="${esc(mm.unit)}" placeholder="Strip of 10" /></div>
              <div class="field"><label class="label muted">Stock Qty</label><input type="number" min="0" id="mm-stock" class="input tabular" value="${esc(mm.stock)}" placeholder="e.g. 25" /></div>
            </div>
          </div>

          ${mm.error ? `<div class="error-box">${esc(mm.error)}</div>` : ''}

          <div style="display:flex;justify-content:flex-end;gap:10px;padding-top:6px">
            <button type="button" class="btn btn-outline" data-action="mm-close">Cancel</button>
            <button type="submit" class="btn btn-green">${mm.id ? 'Save Changes' : 'Add Medicine'}</button>
          </div>
        </form>
      </div>
    </div>`;
  }

  function renderMain() {
    const main = document.getElementById('app-main');
    if (state.tab === 'billing') main.innerHTML = renderBillingView();
    else if (state.tab === 'inventory') main.innerHTML = renderInventoryView();
    else if (state.tab === 'history') main.innerHTML = renderHistoryView();
    else main.innerHTML = renderSettingsView();
  }

  function renderAll() {
    renderHeader();
    renderMain();
    renderPaymentModal();
    renderBillModal();
    renderMedicineModal();
  }

  // Cart & Medicine Actions
  function addMedicineToBill(medId) {
    const med = state.medicines.find((m) => m.id === medId);
    if (!med) return;
    const exp = getExpiryStatus(med.expDate);
    if (exp.status === 'expired') {
      notify(`Added "${med.name}" — Note: this batch is marked expired!`, 'error');
    } else if (exp.status === 'expiring-soon') {
      notify(`Added "${med.name}" (${exp.label})`, 'info');
    }

    const existing = state.cart.find((i) => i.medicineId === med.id);
    if (existing) {
      existing.quantity += 1;
      existing.lineTotal = round2(existing.quantity * existing.unitPrice);
    } else {
      state.cart.push({
        medicineId: med.id,
        name: med.name,
        unit: med.unit,
        batchNo: med.batchNo,
        mfgDate: med.mfgDate,
        expDate: med.expDate,
        unitPrice: med.price,
        quantity: 1,
        lineTotal: round2(med.price),
      });
    }
    state.searchQuery = '';
    state.searchOpen = false;
    state.searchHighlight = 0;
    renderAll();
    const sInput = document.getElementById('med-search-input');
    if (sInput) sInput.focus();
  }

  function updateCartQty(medId, qty) {
    if (qty <= 0) {
      state.cart = state.cart.filter((i) => i.medicineId !== medId);
    } else {
      const item = state.cart.find((i) => i.medicineId === medId);
      if (item) {
        item.quantity = qty;
        item.lineTotal = round2(qty * item.unitPrice);
      }
    }
    renderAll();
  }

  function resetBillDraft() {
    state.cart = [];
    state.customerName = '';
    state.customerPhone = '';
    state.doctorName = '';
    state.notes = '';
    state.discountType = 'percent';
    state.discountValue = 0;
    state.showOptionalMeta = false;
    state.searchQuery = '';
    state.searchOpen = false;
    state.searchHighlight = 0;
  }

  function confirmPayment() {
    const pm = state.paymentModal;
    if (!pm) return;
    const { subtotal, discountAmount, grandTotal } = getBillTotals();
    let payment = null;

    if (pm.method === 'upi') {
      payment = {
        method: 'upi',
        upiAmount: grandTotal,
        cashAmount: 0,
        upiReference: pm.upiRef.trim() || undefined,
      };
    } else if (pm.method === 'cash') {
      const recv = pm.cashReceived.trim() ? round2(Number.parseFloat(pm.cashReceived) || 0) : grandTotal;
      if (recv < grandTotal) {
        pm.error = `Cash received must be at least ${formatINRFixed(grandTotal)}.`;
        renderPaymentModal();
        return;
      }
      payment = {
        method: 'cash',
        upiAmount: 0,
        cashAmount: grandTotal,
        cashReceived: recv,
        changeReturned: round2(recv - grandTotal),
      };
    } else {
      const u = round2(Number.parseFloat(pm.upiInput) || 0);
      const c = round2(Number.parseFloat(pm.cashInput) || 0);
      if (u <= 0 || c <= 0) {
        pm.error = 'Enter positive amounts for both UPI and Cash, or pick a single payment option.';
        renderPaymentModal();
        return;
      }
      if (Math.abs(u + c - grandTotal) > 0.01) {
        pm.error = `UPI (${formatINRFixed(u)}) + Cash (${formatINRFixed(c)}) must equal ${formatINRFixed(grandTotal)}.`;
        renderPaymentModal();
        return;
      }
      payment = {
        method: 'both',
        upiAmount: u,
        cashAmount: c,
        upiReference: pm.upiRef.trim() || undefined,
      };
    }

    const invNum = generateInvoiceNumber(state.settings.invoicePrefix, state.settings.nextInvoiceSeq);
    const invoice = {
      id: `inv-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      invoiceNumber: invNum,
      createdAt: new Date().toISOString(),
      customerName: state.customerName.trim() || 'Walk-in Customer',
      customerPhone: normalizePhone(state.customerPhone),
      doctorName: state.doctorName.trim() || undefined,
      notes: state.notes.trim() || undefined,
      items: state.cart.map((i) => ({ ...i })),
      subtotal,
      discountType: state.discountType,
      discountValue: state.discountValue,
      discountAmount,
      grandTotal,
      payment,
    };

    // Deduct stock qty if tracked
    state.cart.forEach((line) => {
      const med = state.medicines.find((m) => m.id === line.medicineId);
      if (med && typeof med.stock === 'number') {
        med.stock = Math.max(0, med.stock - line.quantity);
      }
    });

    state.invoices.unshift(invoice);
    state.settings.nextInvoiceSeq += 1;
    state.settingsDraft = { ...state.settings };
    saveAll();

    state.paymentModal = null;
    resetBillDraft();
    state.billModal = {
      invoice,
      mode: 'completed',
      phoneInput: invoice.customerPhone || '',
      desktopHint: '',
      busy: null,
    };
    renderAll();
    notify(`Bill ${invNum} saved! Ready to send PDF on WhatsApp.`, 'success');
  }

  // Global Event Delegation
  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-action]');
    // Close billing dropdown when clicking outside
    if (!e.target.closest('#search-box-wrap') && state.searchOpen) {
      state.searchOpen = false;
      updateSearchDropdownOnly();
    }
    if (!btn) return;
    const action = btn.dataset.action;

    if (action === 'tab') {
      state.tab = btn.dataset.tab;
      if (state.tab === 'settings') state.settingsDraft = { ...state.settings };
      renderAll();
    } else if (action === 'add-med') {
      addMedicineToBill(btn.dataset.id);
    } else if (action === 'qty-inc') {
      const item = state.cart.find((i) => i.medicineId === btn.dataset.id);
      if (item) updateCartQty(item.medicineId, item.quantity + 1);
    } else if (action === 'qty-dec') {
      const item = state.cart.find((i) => i.medicineId === btn.dataset.id);
      if (item) updateCartQty(item.medicineId, item.quantity - 1);
    } else if (action === 'rm-item') {
      state.cart = state.cart.filter((i) => i.medicineId !== btn.dataset.id);
      renderAll();
    } else if (action === 'clear-cart') {
      resetBillDraft();
      renderAll();
      notify('Current bill cleared.', 'info');
    } else if (action === 'toggle-opt-meta') {
      state.showOptionalMeta = !state.showOptionalMeta;
      renderMain();
    } else if (action === 'disc-type') {
      state.discountType = btn.dataset.val;
      renderMain();
    } else if (action === 'open-payment') {
      if (state.cart.length === 0) return;
      const { grandTotal } = getBillTotals();
      const half = round2(Math.floor(grandTotal / 2));
      state.paymentModal = {
        method: 'upi',
        upiInput: half > 0 ? String(half) : String(grandTotal),
        cashInput: half > 0 ? String(round2(grandTotal - half)) : '0',
        cashReceived: String(grandTotal),
        upiRef: '',
        error: '',
      };
      renderPaymentModal();
    } else if (action === 'pm-close') {
      state.paymentModal = null;
      renderPaymentModal();
    } else if (action === 'pm-method') {
      if (state.paymentModal) {
        state.paymentModal.method = btn.dataset.val;
        state.paymentModal.error = '';
        renderPaymentModal();
      }
    } else if (action === 'pm-cash-preset') {
      if (state.paymentModal) {
        state.paymentModal.cashReceived = btn.dataset.val;
        state.paymentModal.error = '';
        renderPaymentModal();
      }
    } else if (action === 'pm-go-settings') {
      state.paymentModal = null;
      state.tab = 'settings';
      state.settingsDraft = { ...state.settings };
      renderAll();
    } else if (action === 'pm-confirm') {
      confirmPayment();
    } else if (action === 'bm-close') {
      state.billModal = null;
      renderBillModal();
    } else if (action === 'bm-new-bill') {
      state.billModal = null;
      state.tab = 'billing';
      renderAll();
    } else if (action === 'bm-print') {
      window.print();
    } else if (action === 'bm-download' && state.billModal) {
      state.billModal.busy = 'download';
      renderBillModal();
      try {
        const fn = await downloadBillPdf(state.billModal.invoice);
        notify(`Downloaded ${fn}`, 'success');
      } catch (err) {
        notify((err && err.message) || 'Failed to generate PDF.', 'error');
      } finally {
        if (state.billModal) { state.billModal.busy = null; renderBillModal(); }
      }
    } else if (action === 'bm-open-pdf' && state.billModal) {
      state.billModal.busy = 'preview';
      renderBillModal();
      try {
        const doc = await generateBillPdfDoc(state.billModal.invoice, state.settings);
        const url = URL.createObjectURL(doc.output('blob'));
        window.open(url, '_blank', 'noopener,noreferrer');
        setTimeout(() => URL.revokeObjectURL(url), 60000);
      } catch (err) {
        notify((err && err.message) || 'Failed to open PDF.', 'error');
      } finally {
        if (state.billModal) { state.billModal.busy = null; renderBillModal(); }
      }
    } else if (action === 'bm-whatsapp' && state.billModal) {
      const cleaned = normalizePhone(state.billModal.phoneInput);
      if (state.billModal.phoneInput.trim() && cleaned.length !== 10) {
        notify('Please enter a valid 10-digit WhatsApp number.', 'error');
        return;
      }
      if (cleaned && cleaned !== state.billModal.invoice.customerPhone) {
        state.billModal.invoice.customerPhone = cleaned;
        const stored = state.invoices.find((i) => i.id === state.billModal.invoice.id);
        if (stored) stored.customerPhone = cleaned;
        saveAll();
      }
      state.billModal.busy = 'whatsapp';
      state.billModal.desktopHint = '';
      renderBillModal();
      try {
        const res = await shareBillOnWhatsApp(state.billModal.invoice, cleaned || undefined);
        if (res.mode === 'native-share') {
          notify(`Bill PDF shared (${res.filename})!`, 'success');
        } else if (res.mode === 'download-and-open') {
          state.billModal.desktopHint = `PDF "${res.filename}" downloaded and WhatsApp opened! Attach the downloaded PDF from your Downloads folder in that chat${res.copied ? ' (bill summary is already pre-filled & copied).' : '.'}`;
          notify('PDF downloaded & WhatsApp chat opened!', 'success');
        }
      } catch (err) {
        notify((err && err.message) || 'Could not share PDF. Try downloading.', 'error');
      } finally {
        if (state.billModal) { state.billModal.busy = null; renderBillModal(); }
      }
    } else if (action === 'new-med') {
      state.medModal = { name: '', price: '', mfgDate: '', expDate: '', batchNo: '', unit: 'Strip of 10', stock: '20', category: 'Tablet', error: '' };
      renderMedicineModal();
    } else if (action === 'edit-med') {
      const m = state.medicines.find((x) => x.id === btn.dataset.id);
      if (!m) return;
      state.medModal = {
        id: m.id, name: m.name, price: String(m.price), mfgDate: m.mfgDate, expDate: m.expDate,
        batchNo: m.batchNo || '', unit: m.unit || '', stock: typeof m.stock === 'number' ? String(m.stock) : '',
        category: m.category || 'Tablet', error: '',
      };
      renderMedicineModal();
    } else if (action === 'mm-close') {
      state.medModal = null;
      renderMedicineModal();
    } else if (action === 'inv-filter') {
      state.invFilter = btn.dataset.val;
      renderMain();
    } else if (action === 'inv-del-ask') {
      state.invDeleteId = btn.dataset.id;
      renderMain();
    } else if (action === 'inv-del-cancel') {
      state.invDeleteId = null;
      renderMain();
    } else if (action === 'inv-del-confirm') {
      const target = state.medicines.find((m) => m.id === btn.dataset.id);
      state.medicines = state.medicines.filter((m) => m.id !== btn.dataset.id);
      state.invDeleteId = null;
      saveAll();
      renderAll();
      if (target) notify(`Removed "${target.name}"`, 'info');
    } else if (action === 'hist-range') {
      state.histRange = btn.dataset.val;
      renderMain();
    } else if (action === 'hist-method') {
      state.histMethod = btn.dataset.val;
      renderMain();
    } else if (action === 'hist-del-ask') {
      state.histDeleteId = btn.dataset.id;
      renderMain();
    } else if (action === 'hist-del-cancel') {
      state.histDeleteId = null;
      renderMain();
    } else if (action === 'hist-del-confirm') {
      state.invoices = state.invoices.filter((i) => i.id !== btn.dataset.id);
      state.histDeleteId = null;
      saveAll();
      renderAll();
      notify('Invoice deleted.', 'info');
    } else if (action === 'view-inv') {
      const inv = state.invoices.find((i) => i.id === btn.dataset.id);
      if (inv) {
        state.billModal = { invoice: inv, mode: 'history', phoneInput: inv.customerPhone || '', desktopHint: '', busy: null };
        renderBillModal();
      }
    } else if (action === 'dl-inv') {
      const inv = state.invoices.find((i) => i.id === btn.dataset.id);
      if (!inv) return;
      try {
        const fn = await downloadBillPdf(inv);
        notify(`Downloaded ${fn}`, 'success');
      } catch (err) {
        notify((err && err.message) || 'Failed to generate PDF.', 'error');
      }
    } else if (action === 'wa-inv') {
      const inv = state.invoices.find((i) => i.id === btn.dataset.id);
      if (!inv) return;
      try {
        const res = await shareBillOnWhatsApp(inv);
        if (res.mode === 'download-and-open') notify(`PDF downloaded! Attach "${res.filename}" in WhatsApp.`, 'info');
        else if (res.mode === 'native-share') notify('Bill PDF shared via WhatsApp!', 'success');
      } catch (err) {
        notify((err && err.message) || 'Could not share bill PDF.', 'error');
      }
    } else if (action === 'trigger-logo-upload') {
      const el = document.getElementById('logo-file-input');
      if (el) el.click();
    } else if (action === 'reset-logo') {
      state.settingsDraft.logoDataUrl = '';
      renderMain();
    } else if (action === 'export-backup') {
      const payload = { version: 1, exportedAt: new Date().toISOString(), medicines: state.medicines, invoices: state.invoices, settings: state.settingsDraft };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `pmc-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      notify('Backup JSON downloaded!', 'success');
    } else if (action === 'trigger-import') {
      const el = document.getElementById('import-backup-input');
      if (el) el.click();
    } else if (action === 'reset-samples') {
      state.medicines = SEED_MEDICINES.slice();
      saveAll();
      renderAll();
      notify('Sample medicines restored.', 'info');
    }
  });

  // Focus handling for search dropdown
  document.addEventListener('focusin', (e) => {
    if (e.target.id === 'med-search-input') {
      state.searchOpen = true;
      updateSearchDropdownOnly();
    }
  });

  // Live Input Handlers
  document.addEventListener('input', (e) => {
    const t = e.target;
    if (t.id === 'med-search-input') {
      state.searchQuery = t.value;
      state.searchHighlight = 0;
      state.searchOpen = true;
      updateSearchDropdownOnly();
    } else if (t.id === 'cust-name-input') {
      state.customerName = t.value;
    } else if (t.id === 'cust-phone-input') {
      state.customerPhone = t.value.replace(/[^\d]/g, '').slice(0, 12);
      t.value = state.customerPhone;
      const bad = state.customerPhone.trim().length > 0 && !isValidPhone(state.customerPhone);
      const ok = normalizePhone(state.customerPhone).length === 10 && !bad;
      const grp = document.getElementById('billing-phone-group');
      const err = document.getElementById('phone-error-slot');
      const bdg = document.getElementById('phone-valid-badge');
      const payBtn = document.getElementById('proceed-pay-btn');
      if (grp) grp.classList.toggle('invalid', bad);
      if (err) err.classList.toggle('hidden', !bad);
      if (bdg) bdg.textContent = ok ? 'Valid ✓' : '';
      if (payBtn) payBtn.disabled = state.cart.length === 0 || bad;
    } else if (t.id === 'doctor-input') {
      state.doctorName = t.value;
    } else if (t.id === 'notes-input') {
      state.notes = t.value;
    } else if (t.id === 'disc-val-input') {
      const v = Number.parseFloat(t.value);
      state.discountValue = Number.isFinite(v) && v >= 0 ? v : 0;
      const curPos = t.selectionStart;
      renderMain();
      const nf = document.getElementById('disc-val-input');
      if (nf) { nf.focus(); try { nf.setSelectionRange(curPos, curPos); } catch {} }
    } else if (t.id === 'inv-search-input') {
      state.invSearch = t.value;
      const cur = t.selectionStart;
      renderMain();
      const nf = document.getElementById('inv-search-input');
      if (nf) { nf.focus(); try { nf.setSelectionRange(cur, cur); } catch {} }
    } else if (t.id === 'hist-search-input') {
      state.histSearch = t.value;
      const cur = t.selectionStart;
      renderMain();
      const nf = document.getElementById('hist-search-input');
      if (nf) { nf.focus(); try { nf.setSelectionRange(cur, cur); } catch {} }
    } else if (t.id === 'bm-phone-input' && state.billModal) {
      state.billModal.phoneInput = t.value.replace(/[^\d]/g, '').slice(0, 12);
      t.value = state.billModal.phoneInput;
    } else if (t.id === 'pm-upi-ref' && state.paymentModal) {
      state.paymentModal.upiRef = t.value;
    } else if (t.id === 'pm-cash-recv' && state.paymentModal) {
      state.paymentModal.cashReceived = t.value;
      state.paymentModal.error = '';
      const { grandTotal } = getBillTotals();
      const ch = round2(Math.max(0, (Number.parseFloat(t.value) || 0) - grandTotal));
      const el = document.getElementById('pm-change-val');
      if (el) el.textContent = formatINRFixed(ch);
    } else if ((t.id === 'pm-split-upi' || t.id === 'pm-split-cash') && state.paymentModal) {
      const { grandTotal } = getBillTotals();
      const v = Number.parseFloat(t.value);
      if (t.id === 'pm-split-upi') {
        state.paymentModal.upiInput = t.value;
        if (Number.isFinite(v) && v >= 0 && v <= grandTotal) {
          state.paymentModal.cashInput = String(round2(grandTotal - v));
          const ce = document.getElementById('pm-split-cash');
          if (ce) ce.value = state.paymentModal.cashInput;
        }
      } else {
        state.paymentModal.cashInput = t.value;
        if (Number.isFinite(v) && v >= 0 && v <= grandTotal) {
          state.paymentModal.upiInput = String(round2(grandTotal - v));
          const ue = document.getElementById('pm-split-upi');
          if (ue) ue.value = state.paymentModal.upiInput;
        }
      }
      state.paymentModal.error = '';
      const u = round2(Number.parseFloat(state.paymentModal.upiInput) || 0);
      const c = round2(Number.parseFloat(state.paymentModal.cashInput) || 0);
      const sum = round2(u + c);
      const diff = round2(grandTotal - sum);
      const ok = Math.abs(diff) <= 0.01 && u > 0 && c > 0;
      const st = document.getElementById('pm-split-status');
      if (st) {
        st.className = `split-status ${ok ? 'ok' : 'warn'}`;
        st.innerHTML = `<span>UPI + Cash = ${formatINRFixed(sum)}</span><span>${Math.abs(diff) <= 0.01 ? 'Exact match' : diff > 0 ? `Remaining: ${formatINRFixed(diff)}` : `Exceeds by: ${formatINRFixed(Math.abs(diff))}`}</span>`;
      }
      const qrSlot = document.getElementById('pm-split-qr-slot');
      if (qrSlot) {
        const qrUrl = u > 0 ? makeUpiQrDataUrl(state.settings.upiId, state.settings.shopName, u) : '';
        qrSlot.innerHTML = state.settings.upiId.trim() && qrUrl && u > 0
          ? `<div style="display:flex;align-items:center;gap:12px;margin-top:10px;background:#fff;border:1px solid var(--border);border-radius:10px;padding:8px">
              <div class="qr-frame sm"><img src="${qrUrl}" alt="Split UPI QR" /></div>
              <div style="font-size:12px">
                <div style="font-weight:700;color:var(--navy)">Scan QR for UPI part: ${formatINRFixed(u)}</div>
                <div style="color:#64748b">UPI ID: ${esc(state.settings.upiId)}</div>
                <div style="color:#334155;margin-top:2px">Collect remaining <strong>${formatINRFixed(c)}</strong> in cash.</div>
              </div>
            </div>`
          : '';
      }
      const errSlot = document.getElementById('pm-error-slot');
      if (errSlot) errSlot.innerHTML = '';
    } else if (t.id === 'set-wm-opacity') {
      state.settingsDraft.watermarkOpacity = Number.parseFloat(t.value);
      const lbl = document.getElementById('wm-opacity-label');
      if (lbl) lbl.textContent = `${Math.round(state.settingsDraft.watermarkOpacity * 100)}%`;
      const prev = document.getElementById('settings-preview-slot');
      if (prev) prev.innerHTML = renderInvoicePaperHTML(makeSamplePreviewInvoice(state.settingsDraft), state.settingsDraft, { compact: true });
    } else if (['set-shopName', 'set-tagline', 'set-address', 'set-phone', 'set-email', 'set-dl', 'set-gstin', 'set-prefix', 'set-upi', 'set-footer'].includes(t.id)) {
      const map = {
        'set-shopName': 'shopName',
        'set-tagline': 'tagline',
        'set-address': 'address',
        'set-phone': 'phone',
        'set-email': 'email',
        'set-dl': 'dlNumber',
        'set-gstin': 'gstin',
        'set-prefix': 'invoicePrefix',
        'set-upi': 'upiId',
        'set-footer': 'footerNote',
      };
      state.settingsDraft[map[t.id]] = t.value;
      const prev = document.getElementById('settings-preview-slot');
      if (prev) prev.innerHTML = renderInvoicePaperHTML(makeSamplePreviewInvoice(state.settingsDraft), state.settingsDraft, { compact: true });
    }
  });

  // Change Handlers (qty input, file inputs)
  document.addEventListener('change', (e) => {
    const t = e.target;
    if (t.dataset && t.dataset.action === 'qty-input') {
      const v = Number.parseInt(t.value, 10);
      if (Number.isFinite(v) && v >= 1) updateCartQty(t.dataset.id, v);
      else renderMain();
    } else if (t.id === 'logo-file-input') {
      const file = t.files && t.files[0];
      if (!file) return;
      if (!file.type.startsWith('image/')) { notify('Please choose an image file (JPG/PNG/WebP).', 'error'); return; }
      const r = new FileReader();
      r.onload = () => {
        const img = new Image();
        img.onload = () => {
          const max = 512;
          const sc = Math.min(1, max / Math.max(img.width, img.height));
          const c = document.createElement('canvas');
          c.width = Math.max(1, Math.round(img.width * sc));
          c.height = Math.max(1, Math.round(img.height * sc));
          c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
          state.settingsDraft.logoDataUrl = c.toDataURL('image/png');
          renderMain();
          notify('Logo updated! Click Save Settings to apply.', 'info');
        };
        img.src = r.result;
      };
      r.readAsDataURL(file);
    } else if (t.id === 'import-backup-input') {
      const file = t.files && t.files[0];
      if (!file) return;
      const r = new FileReader();
      r.onload = () => {
        try {
          const parsed = JSON.parse(String(r.result));
          if (!Array.isArray(parsed.medicines) || !Array.isArray(parsed.invoices) || !parsed.settings) {
            throw new Error('bad');
          }
          state.medicines = parsed.medicines;
          state.invoices = parsed.invoices;
          state.settings = { ...DEFAULT_SETTINGS, ...parsed.settings };
          state.settingsDraft = { ...state.settings };
          saveAll();
          renderAll();
          notify('Backup restored successfully!', 'success');
        } catch {
          notify('Invalid backup JSON file.', 'error');
        }
      };
      r.readAsText(file);
      t.value = '';
    }
  });

  // Form Submit Handlers
  document.addEventListener('submit', (e) => {
    if (e.target.id === 'med-form' && state.medModal) {
      e.preventDefault();
      const name = document.getElementById('mm-name').value.trim();
      const price = Number.parseFloat(document.getElementById('mm-price').value);
      const mfgDate = document.getElementById('mm-mfg').value;
      const expDate = document.getElementById('mm-exp').value;
      const batchNo = document.getElementById('mm-batch').value.trim();
      const unit = document.getElementById('mm-unit').value.trim();
      const stockRaw = document.getElementById('mm-stock').value.trim();
      const category = document.getElementById('mm-category').value;

      state.medModal = { ...state.medModal, name, price: String(price || ''), mfgDate, expDate, batchNo, unit, stock: stockRaw, category, error: '' };
      if (!name) { state.medModal.error = 'Please enter the medicine name.'; renderMedicineModal(); return; }
      if (!Number.isFinite(price) || price <= 0) { state.medModal.error = 'Please enter a valid price greater than 0.'; renderMedicineModal(); return; }
      if (!mfgDate || !expDate) { state.medModal.error = 'Please select both MFG and EXP dates.'; renderMedicineModal(); return; }
      if (expDate <= mfgDate) { state.medModal.error = 'Expiry date must be later than the manufacturing date.'; renderMedicineModal(); return; }

      const stock = stockRaw ? Math.max(0, Number.parseInt(stockRaw, 10) || 0) : undefined;
      const now = new Date().toISOString();
      if (state.medModal.id) {
        const idx = state.medicines.findIndex((m) => m.id === state.medModal.id);
        if (idx >= 0) {
          state.medicines[idx] = { ...state.medicines[idx], name, price: round2(price), mfgDate, expDate, batchNo: batchNo || undefined, unit: unit || undefined, stock, category, updatedAt: now };
        }
        notify(`Updated "${name}"`, 'success');
      } else {
        state.medicines.unshift({
          id: `med-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          name, price: round2(price), mfgDate, expDate, batchNo: batchNo || undefined, unit: unit || undefined, stock, category, createdAt: now, updatedAt: now,
        });
        notify(`Added "${name}" to inventory!`, 'success');
      }
      state.medModal = null;
      saveAll();
      renderAll();
    } else if (e.target.id === 'settings-form') {
      e.preventDefault();
      const d = state.settingsDraft;
      if (!d.shopName.trim()) { notify('Shop name cannot be empty.', 'error'); return; }
      state.settings = {
        ...d,
        shopName: d.shopName.trim(),
        invoicePrefix: (d.invoicePrefix || 'PMC').trim().toUpperCase(),
        upiId: (d.upiId || '').trim(),
        phone: normalizePhone(d.phone || ''),
      };
      state.settingsDraft = { ...state.settings };
      saveAll();
      renderAll();
      notify('Shop settings saved!', 'success');
    }
  });

  // Keyboard Navigation (Search bar + '/' shortcut)
  document.addEventListener('keydown', (e) => {
    const t = e.target;
    if (t.id === 'med-search-input') {
      const matches = getSearchMatches(state.searchQuery);
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        state.searchOpen = true;
        state.searchHighlight = Math.min(Math.max(0, matches.length - 1), state.searchHighlight + 1);
        updateSearchDropdownOnly();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        state.searchHighlight = Math.max(0, state.searchHighlight - 1);
        updateSearchDropdownOnly();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const m = matches[state.searchHighlight];
        if (m) addMedicineToBill(m.id);
      } else if (e.key === 'Escape') {
        state.searchOpen = false;
        updateSearchDropdownOnly();
      }
      return;
    }

    const inInput = t && ['INPUT', 'TEXTAREA', 'SELECT'].includes(t.tagName);
    if (e.key === '/' && !inInput && state.tab === 'billing' && !state.paymentModal && !state.billModal) {
      e.preventDefault();
      const s = document.getElementById('med-search-input');
      if (s) {
        s.focus();
        state.searchOpen = true;
        updateSearchDropdownOnly();
      }
    }
  });

  // Initial Render
  renderAll();
})();
