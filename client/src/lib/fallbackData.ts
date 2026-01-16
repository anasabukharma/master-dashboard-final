// Fallback data when API is unavailable
export const fallbackVisitors = [
  {
    _id: '1',
    sessionId: 'session-001',
    name: 'أحمد محمد',
    phone: '+966501234567',
    isActive: true,
    lastActivity: new Date(Date.now() - 2 * 60000).toISOString(),
    currentPage: '/checkout',
    deviceInfo: {
      ipAddress: '192.168.1.100',
      browser: 'Chrome',
      os: 'Windows 10',
      device: 'Desktop',
      country: 'Saudi Arabia',
      city: 'Riyadh',
      userAgent: 'Mozilla/5.0...',
    },
    formData: {
      step1: {
        accountType: 'personal',
        email: 'ahmed@example.com',
      },
      step2: {
        firstName: 'أحمد',
        lastName: 'محمد',
        phone: '+966501234567',
      },
      step3: {
        password: 'SecurePass123!@#',
        confirmPassword: 'SecurePass123!@#',
      },
      step4: {
        cardNumber: '4532123456789012',
        expiryDate: '12/25',
        cvv: '123',
        cardholderName: 'Ahmed Mohammed',
      },
    },
    history: [
      { page: '/login', timestamp: new Date(Date.now() - 10 * 60000).toISOString() },
      { page: '/register', timestamp: new Date(Date.now() - 8 * 60000).toISOString() },
      { page: '/checkout', timestamp: new Date(Date.now() - 2 * 60000).toISOString() },
    ],
    createdAt: new Date(Date.now() - 30 * 60000).toISOString(),
    lastUpdated: new Date(Date.now() - 2 * 60000).toISOString(),
    badge: 'active' as const,
    status: 'typing' as const,
  },
  {
    _id: '2',
    sessionId: 'session-002',
    name: 'فاطمة علي',
    phone: '+966551234567',
    isActive: true,
    lastActivity: new Date(Date.now() - 5 * 60000).toISOString(),
    currentPage: '/payment',
    deviceInfo: {
      ipAddress: '192.168.1.101',
      browser: 'Safari',
      os: 'iOS',
      device: 'iPhone',
      country: 'United Arab Emirates',
      city: 'Dubai',
      userAgent: 'Mozilla/5.0...',
    },
    formData: {
      step1: {
        accountType: 'business',
        email: 'fatima@example.com',
      },
      step2: {
        firstName: 'فاطمة',
        lastName: 'علي',
        phone: '+966551234567',
      },
      step3: {
        password: 'MyPassword456!@#',
        confirmPassword: 'MyPassword456!@#',
      },
    },
    history: [
      { page: '/login', timestamp: new Date(Date.now() - 15 * 60000).toISOString() },
      { page: '/register', timestamp: new Date(Date.now() - 12 * 60000).toISOString() },
      { page: '/payment', timestamp: new Date(Date.now() - 5 * 60000).toISOString() },
    ],
    createdAt: new Date(Date.now() - 45 * 60000).toISOString(),
    lastUpdated: new Date(Date.now() - 5 * 60000).toISOString(),
    badge: 'new' as const,
    status: 'waiting' as const,
  },
  {
    _id: '3',
    sessionId: 'session-003',
    name: 'محمود حسن',
    phone: '+966561234567',
    isActive: false,
    lastActivity: new Date(Date.now() - 1 * 3600000).toISOString(),
    currentPage: '/dashboard',
    deviceInfo: {
      ipAddress: '192.168.1.102',
      browser: 'Firefox',
      os: 'Ubuntu',
      device: 'Laptop',
      country: 'Egypt',
      city: 'Cairo',
      userAgent: 'Mozilla/5.0...',
    },
    formData: {
      step1: {
        accountType: 'personal',
        email: 'mahmoud@example.com',
      },
      step2: {
        firstName: 'محمود',
        lastName: 'حسن',
        phone: '+966561234567',
      },
      step3: {
        password: 'ComplexPass789!@#',
        confirmPassword: 'ComplexPass789!@#',
      },
      step4: {
        cardNumber: '5425233010103010',
        expiryDate: '06/26',
        cvv: '456',
        cardholderName: 'Mahmoud Hassan',
      },
      step5: {
        verificationCode: '123456',
      },
      step6: {
        status: 'completed',
        completedAt: new Date(Date.now() - 2 * 3600000).toISOString(),
      },
    },
    history: [
      { page: '/login', timestamp: new Date(Date.now() - 3 * 3600000).toISOString() },
      { page: '/register', timestamp: new Date(Date.now() - 2.5 * 3600000).toISOString() },
      { page: '/checkout', timestamp: new Date(Date.now() - 2 * 3600000).toISOString() },
      { page: '/payment', timestamp: new Date(Date.now() - 1.5 * 3600000).toISOString() },
      { page: '/dashboard', timestamp: new Date(Date.now() - 1 * 3600000).toISOString() },
    ],
    createdAt: new Date(Date.now() - 4 * 3600000).toISOString(),
    lastUpdated: new Date(Date.now() - 1 * 3600000).toISOString(),
    badge: 'completed' as const,
    status: 'idle' as const,
  },
];

export const fallbackStats = {
  totalVisitors: 156,
  activeVisitors: 12,
  visitorsByPage: [
    { _id: '/login', count: 45 },
    { _id: '/register', count: 38 },
    { _id: '/checkout', count: 32 },
    { _id: '/payment', count: 28 },
    { _id: '/dashboard', count: 13 },
  ],
};
