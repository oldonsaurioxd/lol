// services/api.js

// Helper function to simulate network delay for API calls
const simulateDelay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// --- API FUNCTIONS ---
// Each function now contains its specific mock data constants.

/**
 * Simulates a user login API call.
 * This function handles mock authentication logic and simulates network latency.
 *
 * @param {string} userId - The ID of the selected user.
 * @param {string} password - The password entered by the user.
 * @returns {Promise<{status: number, data: object}>} An object containing HTTP-like status and a data payload.
 */
export const loginUser = async (userId, password) => {
  // Mock data specific to loginUser function
  const mockLoginSuccessResponse = {
    success: true,
    token: 'mock_jwt_token_12345_abcde',
    user: { id: 'user_alice', name: 'Alice Smith', role: 'Administrador', email: 'alice@example.com' },
  };

  const mockLoginFailureResponse = {
    success: false,
    message: 'Credenciales inválidas. Por favor, inténtelo de nuevo.', // Invalid credentials
  };

  const mockNetworkErrorResponse = {
    success: false,
    message: 'Error de red. No se pudo conectar con el servidor.', // Network error
  };

  await simulateDelay(1500); // Simulate a 1.5-second network delay for login

  try {
    console.log(`Mock API: Attempting login for user: ${userId} with password: ${password}`);

    if (userId === 'user_alice' && password === '123456') {
      return { status: 200, data: mockLoginSuccessResponse };
    } else if (userId === 'user_bob' && password === 'failpass') {
      return { status: 401, data: { success: false, message: 'La cuenta está bloqueada temporalmente.' } }; // Account temporarily locked
    } else {
      return { status: 401, data: mockLoginFailureResponse };
    }
  } catch (error) {
    console.error('Mock API: Error during login simulation:', error);
    return { status: 500, data: mockNetworkErrorResponse };
  }
};

/**
 * Simulates fetching a list of users from an API.
 * This function provides mock user data and simulates network latency.
 *
 * @returns {Promise<{status: number, data: Array<object>}>} An object containing HTTP-like status and an array of user objects.
 */
export const fetchUsers = async () => {
  // Mock data specific to fetchUsers function
  const mockUsers = [
    { id: 'user_alice', name: 'Alice Smith', role: 'Administrador', email: 'alice@example.com' },
    { id: 'user_bob', name: 'Bob Johnson', role: 'Supervisor', email: 'bob@example.com' },
    { id: 'user_charlie', name: 'Carlos López', role: 'Operador', email: 'carlos@example.com' },
    { id: 'user_diana', name: 'Ana Martínez', role: 'Supervisor', email: 'ana@example.com' },
    { id: 'user_eve', name: 'Luis Rodríguez', role: 'Operador', email: 'luis@example.com' },
    { id: 'user_frank', name: 'Carmen Sánchez', role: 'Administrador', email: 'carmen@example.com' },
    { id: 'user_grace', name: 'Pedro Jiménez', role: 'Operador', email: 'pedro@example.com' },
    { id: 'user_heidi', name: 'Laura Torres', role: 'Supervisor', email: 'laura@example.com' },
    { id: 'user_ivan', name: 'Roberto Díaz', role: 'Operador', email: 'roberto@example.com' },
    { id: 'user_judy', name: 'Elena Vargas', role: 'Supervisor', email: 'elena@example.com' },
    { id: 'user_ken', name: 'Miguel Castro', role: 'Administrador', email: 'miguel@example.com' },
    { id: 'user_lisa', name: 'Sofia Herrera', role: 'Operador', email: 'sofia@example.com' },
  ];

  await simulateDelay(1000); // Simulate a 1-second network delay for fetching users

  try {
    console.log('Mock API: Fetching users...');
    return { status: 200, data: mockUsers };
  } catch (error) {
    console.error('Mock API: Error fetching users simulation:', error);
    return { status: 500, data: [], message: 'No se pudieron cargar los usuarios.' };
  }
};

/**
 * Simulates a data synchronization API call.
 * This function simulates network latency and random success/failure.
 *
 * @returns {Promise<{status: number, data: object}>} An object containing HTTP-like status and a data payload.
 */
export const syncData = async () => {
  // Mock data specific to syncData function
  const mockNetworkErrorResponse = {
    success: false,
    message: 'Error de red. No se pudo conectar con el servidor.', // Network error
  };

  await simulateDelay(3000); // Longer delay for sync operation

  try {
    console.log('Mock API: Syncing data...');
    const success = Math.random() > 0.3; // 70% chance of success
    if (success) {
      return { status: 200, data: { success: true, message: 'Datos sincronizados correctamente.' } };
    } else {
      return { status: 500, data: { success: false, message: 'Error al sincronizar los datos.' } };
    }
  } catch (error) {
    console.error('Mock API: Error during sync simulation:', error);
    return { status: 500, data: mockNetworkErrorResponse };
  }
};

/**
 * Simulates fetching the number of active orders.
 * This function provides a random mock number and simulates network latency.
 *
 * @returns {Promise<{status: number, data: object}>} An object containing HTTP-like status and the active orders count.
 */
export const fetchActiveOrders = async () => {
  // Mock data specific to fetchActiveOrders function
  const mockNetworkErrorResponse = {
    success: false,
    message: 'Error de red. No se pudo conectar con el servidor.', // Network error
  };

  await simulateDelay(1000); // Simulate a 1-second network delay

  try {
    console.log('Mock API: Fetching active orders...');
    const activeOrdersCount = Math.floor(Math.random() * 15) + 1; // Random number between 1 and 15
    return { status: 200, data: { activeOrders: activeOrdersCount } };
  } catch (error) {
    console.error('Mock API: Error fetching active orders simulation:', error);
    return { status: 500, data: { activeOrders: 0 }, message: 'No se pudieron cargar las órdenes activas.' }; // Could not load active orders
  }
};

/**
 * Simulates fetching a list of application orders.
 * This function provides mock order data and simulates network latency.
 *
 * @returns {Promise<{status: number, data: Array<object>}>} An object containing HTTP-like status and an array of order objects.
 */
export const fetchApplicationOrders = async () => {
  // Mock data specific to fetchApplicationOrders function
  const mockOrders = [
    {
      id: 'ORD-001',
      name: 'Riego Paltos',
      products: ['Fertilizante NPK', 'Sulfato de Potasio', 'Urea', 'Micronutrientes', 'Quelato de Hierro', 'Ácido Bórico'],
      status: 'pending',
      totalProducts: 6
    },
    {
      id: 'ORD-002',
      name: 'Fumigación Viñedos',
      products: ['Fungicida Cobre', 'Insecticida Orgánico'],
      status: 'pending',
      totalProducts: 2
    },
    {
      id: 'ORD-003',
      name: 'Nutrición Cítricos',
      products: ['Quelato de Hierro', 'Ácido Bórico', 'Sulfato de Zinc', 'Nitrato de Calcio', 'Magnesio'],
      status: 'pending',
      totalProducts: 5
    },
    {
      id: 'ORD-004',
      name: 'Control Malezas',
      products: ['Glifosato', 'Herbicida Selectivo', 'Surfactante', 'Adherente'],
      status: 'pending',
      totalProducts: 4
    },
    {
      id: 'ORD-005',
      name: 'Fertilización Maíz',
      products: ['Urea Granulada', 'Superfosfato', 'Cloruro de Potasio'],
      status: 'pending',
      totalProducts: 3
    }
  ];

  const mockNetworkErrorResponse = {
    success: false,
    message: 'Error de red. No se pudo conectar con el servidor.', // Network error
  };

  await simulateDelay(1200); // Simulate a 1.2-second network delay

  try {
    console.log('Mock API: Fetching application orders...');
    return { status: 200, data: mockOrders };
  } catch (error) {
    console.error('Mock API: Error fetching application orders simulation:', error);
    return { status: 500, data: [], message: 'No se pudieron cargar las órdenes de aplicación.' }; // Could not load application orders
  }
};

/**
 * Simulates fetching product details by code.
 *
 * @param {string} productCode - The code of the product to fetch.
 * @returns {Promise<{status: number, data: object}>} An object containing HTTP-like status and product data.
 */
export const fetchProductDetails = async (productCode) => {
  // Mock product data - in real app this would come from API
  const mockProductData = {
    '11': { // Example for QR scanned product
      name: 'Fertilizante NPK 20-20-20',
      code: '11',
      warehouses: [
        { name: 'Bodega Principal', amount: '150 kg' },
        { name: 'Bodega Norte', amount: '75 kg' },
        { name: 'Bodega Sur', amount: '200 kg' },
        { name: 'Bodega Este', amount: '0 kg' },
      ],
      scannedContainer: true, // Specific to QR scan for a container
      containerAmount: '25 kg'
    },
    '12': { // Example for manual input product
      name: 'Insecticida Orgánico X',
      code: '12',
      warehouses: [
        { name: 'Bodega Principal', amount: '50 L' },
        { name: 'Bodega Central', amount: '10 L' },
      ],
      scannedContainer: false,
    },
    '211': { // Another example product
      name: 'Semilla de Maíz Híbrido',
      code: '211',
      warehouses: [
        { name: 'Bodega Principal', amount: '100 sacos' },
        { name: 'Bodega Norte', amount: '20 sacos' },
      ],
      scannedContainer: false,
    },
    // Add more mock products as needed
  };

  const mockNetworkErrorResponse = {
    success: false,
    message: 'Error de red. No se pudo conectar con el servidor.', // Network error
  };

  await simulateDelay(1500); // Simulate a 1.5-second network delay

  try {
    console.log(`Mock API: Fetching details for product code: ${productCode}`);

    const product = mockProductData[productCode];

    if (product) {
      return { status: 200, data: product };
    } else {
      return { status: 404, data: { message: 'Producto no encontrado.' } }; // Product not found
    }
  } catch (error) {
    console.error('Mock API: Error fetching product details simulation:', error);
    return { status: 500, data: mockNetworkErrorResponse };
  }
};
