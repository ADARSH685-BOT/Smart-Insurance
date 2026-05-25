export const mockProducts = [
  // Health Insurance
  {
    id: "health-basic",
    name: "AuraBasic Care Shield",
    category: "Health",
    coverage: 50000,
    premium: 240,
    features: [
      "24/7 Virtual Telehealth Support",
      "Essential Inpatient Coverage",
      "Standard Prescription Drug Discount"
    ],
    description: "Designed for individuals seeking core protection at an affordable premium rate. Includes full general practitioner access.",
    isActive: true
  },
  {
    id: "health-standard",
    name: "AuraStandard Health Protector",
    category: "Health",
    coverage: 250000,
    premium: 720,
    features: [
      "Zero Copay at Preferred Providers",
      "Comprehensive Dental & Vision Care",
      "Alternative Medicine & Mental Wellness"
    ],
    description: "Our most popular mid-tier plan. Offers robust coverage, private ward options, and minimal out-of-pocket costs.",
    isActive: true
  },
  {
    id: "health-premium",
    name: "AuraElite Medical Protection",
    category: "Health",
    coverage: 1000000,
    premium: 1800,
    features: [
      "Global Worldwide Medical Coverage",
      "Premium Private Suite Lodging",
      "Comprehensive Annual Executive Health Checkups"
    ],
    description: "The ultimate healthcare safeguard, unlocking unrestricted access to private worldwide specialists and VIP amenities.",
    isActive: true
  },

  // Life Insurance
  {
    id: "life-term",
    name: "SafeGuard Term Protection",
    category: "Life",
    coverage: 500000,
    premium: 360,
    features: [
      "Fixed Premiums for Entire Term",
      "Critical Illness Rider Included",
      "Accelerated Terminal Illness Benefit"
    ],
    description: "Pure protection that guarantees financial peace of mind for your loved ones at highly attractive premium rates.",
    isActive: true
  },
  {
    id: "life-endowment",
    name: "WealthBuilder Endowment Plan",
    category: "Life",
    coverage: 300000,
    premium: 1200,
    features: [
      "Guaranteed Maturity Cash Payouts",
      "Compounded Reversionary Bonuses",
      "Flexible Premium Payment Periods"
    ],
    description: "A dual-benefit trust vehicle combining robust life cover with a disciplined, low-risk capital growth structure.",
    isActive: true
  },
  {
    id: "life-whole",
    name: "AuraLegacy Whole Life Trust",
    category: "Life",
    coverage: 1500000,
    premium: 2800,
    features: [
      "Lifelong Coverage with Cash Accumulation",
      "Estate Tax & Wealth Transfer Shield",
      "Annual Dividend Reinvestment Toggles"
    ],
    description: "A permanent wealth protection policy engineered for high-net-worth estate planning, wealth transfer, and cash liquidity.",
    isActive: true
  },

  // Vehicle Insurance
  {
    id: "vehicle-2w",
    name: "AuraRider 2-Wheeler Explorer",
    category: "Vehicle",
    coverage: 15000,
    premium: 90,
    features: [
      "Zero-Depreciation Parts Coverage",
      "24/7 Emergency Roadside Towing",
      "Personal Accident Protection"
    ],
    description: "Complete security for motorcycles and performance motorbikes, keeping you free to explore.",
    isActive: true
  },
  {
    id: "vehicle-4w",
    name: "AuraDrive Executive Custom",
    category: "Vehicle",
    coverage: 80000,
    premium: 650,
    features: [
      "Bumper-to-Bumper Total Damage Cover",
      "Complimentary Luxury Loaner Vehicles",
      "Windshield & Engine Protect Add-ons"
    ],
    description: "Designed for premium sedans and SUVs, ensuring zero-compromise repair standards at certified dealerships.",
    isActive: true
  },
  {
    id: "vehicle-commercial",
    name: "AuraFleet Commercial Armor",
    category: "Vehicle",
    coverage: 250000,
    premium: 1950,
    features: [
      "Multi-Vehicle Consolidated Liability",
      "On-Board Cargo & Goods Indemnity",
      "Interstate Towing & Legal Liability"
    ],
    description: "A robust logistics policy built to safeguard cargo, utility vans, and operations vehicles from supply disruptions.",
    isActive: true
  },

  // Home Insurance
  {
    id: "home-standard",
    name: "SafeHaven Standard Protection",
    category: "Home",
    coverage: 200000,
    premium: 400,
    features: [
      "Standard Fire & Smoke Damage",
      "Theft & Forced Entry Cover",
      "Temporary Alternate Living Expenses"
    ],
    description: "Essential home protection securing structural brickwork, main roofs, and primary interior installations.",
    isActive: true
  },
  {
    id: "home-premium",
    name: "AuraEstate Premium Shield",
    category: "Home",
    coverage: 600000,
    premium: 980,
    features: [
      "Natural Disaster & Flood Protection",
      "Premium Jewelry & Vault Coverages",
      "Third-Party Landscaping & Pool Damage"
    ],
    description: "Elevated coverage for luxury residences, incorporating secondary assets, precious items, and perimeter landscaping.",
    isActive: true
  },
  {
    id: "home-fortress",
    name: "AuraFortress Mansion Reserve",
    category: "Home",
    coverage: 2500000,
    premium: 3200,
    features: [
      "Unlimited Structural Rebuild Cover",
      "Private Curated Art Collection Protection",
      "VIP Legal & Cyber-Security Home Shield"
    ],
    description: "The absolute gold standard in domestic estate security, protecting high-value assets and historical structures.",
    isActive: true
  }
];

export const mockUsers = [
  {
    id: "cust-1",
    name: "Adarsh Kumar",
    email: "customer@auratrust.com",
    phone: "+91 98765 43210",
    role: "customer",
    kycStatus: "Approved",
    address: "Penthouse A, Skyline Heights, New Delhi, DL 110001",
    dob: "1994-08-15",
    password: "password123",
    active: true
  },
  {
    id: "cust-2",
    name: "Sophia Vance",
    email: "sophia@auratrust.com",
    phone: "+1 (555) 234-5678",
    role: "customer",
    kycStatus: "Pending",
    address: "888 Golden Gate Avenue, San Francisco, CA 94102",
    dob: "1990-04-20",
    password: "password123",
    active: true
  },
  {
    id: "cust-3",
    name: "Marcus Stone",
    email: "marcus@auratrust.com",
    phone: "+44 20 7946 0192",
    role: "customer",
    kycStatus: "Action Required",
    address: "12 Mayfair Gardens, London, W1K 5HD",
    dob: "1985-11-03",
    password: "password123",
    active: false
  },
  {
    id: "admin-1",
    name: "Chief Admin Officer",
    email: "admin@auratrust.com",
    phone: "+1 (800) 555-0100",
    role: "admin",
    kycStatus: "Approved",
    address: "AuraTrust Headquarters, Wall Street, NY 10005",
    dob: "1980-01-01",
    password: "admin123",
    active: true
  }
];

export const mockUserPolicies = [
  {
    policyNo: "AT-HLTH-90210",
    userId: "cust-1",
    productId: "health-premium",
    coverageAmount: 1000000,
    customizedCoverage: 1200000,
    premiumAmount: 1800,
    startDate: "2025-01-10",
    endDate: "2026-01-09",
    status: "Active"
  },
  {
    policyNo: "AT-LIFE-54321",
    userId: "cust-1",
    productId: "life-term",
    coverageAmount: 500000,
    customizedCoverage: 500000,
    premiumAmount: 360,
    startDate: "2025-03-20",
    endDate: "2026-03-19",
    status: "Active"
  },
  {
    policyNo: "AT-VEHC-33445",
    userId: "cust-2",
    productId: "vehicle-4w",
    coverageAmount: 80000,
    customizedCoverage: 95000,
    premiumAmount: 720,
    startDate: "2024-11-15",
    endDate: "2025-11-14",
    status: "Active"
  },
  {
    policyNo: "AT-HOME-12233",
    userId: "cust-2",
    productId: "home-premium",
    coverageAmount: 600000,
    customizedCoverage: 600000,
    premiumAmount: 980,
    startDate: "2025-05-01",
    endDate: "2026-04-30",
    status: "Active"
  },
  {
    policyNo: "AT-HLTH-77665",
    userId: "cust-3",
    productId: "health-basic",
    coverageAmount: 50000,
    customizedCoverage: 50000,
    premiumAmount: 240,
    startDate: "2023-04-05",
    endDate: "2024-04-04",
    status: "Expired"
  }
];

export const mockClaims = [
  {
    claimId: "CLM-883719",
    userId: "cust-1",
    policyNo: "AT-HLTH-90210",
    incidentType: "Medical Surgery Reimbursement",
    incidentDate: "2025-04-12",
    description: "Claim filed for emergency dental crown installation and root canal therapy. All hospital invoices attached.",
    amount: 3400,
    status: "Under Review",
    timeline: [
      { status: "Submitted", date: "2025-04-13", comment: "Claim filed by Adarsh Kumar via online portal." },
      { status: "Under Review", date: "2025-04-14", comment: "Claim assigned to Medical Evaluator Clara Sterling." }
    ]
  },
  {
    claimId: "CLM-110293",
    userId: "cust-1",
    policyNo: "AT-LIFE-54321",
    incidentType: "Critical Illness Payout Request",
    incidentDate: "2025-05-02",
    description: "Claim submitted regarding diagnostic confirmation of acute cardiac treatment under SafeGuard term life protection.",
    amount: 15000,
    status: "Submitted",
    timeline: [
      { status: "Submitted", date: "2025-05-03", comment: "Claim registered and initial diagnostic reports received." }
    ]
  },
  {
    claimId: "CLM-998822",
    userId: "cust-2",
    policyNo: "AT-VEHC-33445",
    incidentType: "Automobile Collision Repair",
    incidentDate: "2025-02-18",
    description: "Front fender and headlight assembly replaced after a minor parking garage fender bender.",
    amount: 1250,
    status: "Approved",
    timeline: [
      { status: "Submitted", date: "2025-02-19", comment: "Claim filed with dashcam and photo attachments." },
      { status: "Under Review", date: "2025-02-21", comment: "Damage inspected by local certified surveyor." },
      { status: "Approved", date: "2025-02-24", comment: "Claim approved. Payout of $1,250 settled to garage." }
    ]
  }
];

export const mockPayments = [
  {
    transactionId: "TXN-773821",
    userId: "cust-1",
    policyNo: "AT-HLTH-90210",
    policyName: "AuraElite Medical Protection",
    amount: 1800,
    date: "2025-01-10",
    mode: "Card",
    status: "Success"
  },
  {
    transactionId: "TXN-882193",
    userId: "cust-1",
    policyNo: "AT-LIFE-54321",
    policyName: "SafeGuard Term Protection",
    amount: 360,
    date: "2025-03-20",
    mode: "UPI",
    status: "Success"
  },
  {
    transactionId: "TXN-998273",
    userId: "cust-2",
    policyNo: "AT-VEHC-33445",
    policyName: "AuraDrive Executive Custom",
    amount: 720,
    date: "2024-11-15",
    mode: "Netbanking",
    status: "Success"
  },
  {
    transactionId: "TXN-554637",
    userId: "cust-2",
    policyNo: "AT-HOME-12233",
    policyName: "AuraEstate Premium Shield",
    amount: 980,
    date: "2025-05-01",
    mode: "Card",
    status: "Success"
  }
];

export const mockNotifications = [
  {
    id: "notif-1",
    userId: "cust-1",
    title: "Premium Due Reminder",
    message: "Your premium for AuraElite Medical Protection is due in 15 days. Enjoy extended luxury healthcare benefits seamlessly.",
    date: "2026-05-20",
    read: false,
    type: "payment"
  },
  {
    id: "notif-2",
    userId: "cust-1",
    title: "Claim Status Update",
    message: "Your claim CLM-883719 (Medical Surgery Reimbursement) has been updated to 'Under Review'.",
    date: "2026-05-24",
    read: false,
    type: "claim"
  },
  {
    id: "notif-3",
    userId: "cust-2",
    title: "Welcome to AuraTrust!",
    message: "Your KYC details are pending review. Complete details to experience premier insurance trust services.",
    date: "2026-05-01",
    read: true,
    type: "alert"
  }
];
