/**
 * API Endpoint Testing Script
 * Tests all 35 discovered API endpoints
 * Executes against the running backend at http://3.218.7.19:8080
 */

const API_BASE_URL = "http://3.218.7.19:8080";
const REQUEST_TIMEOUT = 10000;

// Test results storage
const results = {
  working: [],
  notWorking: [],
  total: 0,
};

// Dummy test data
const testData = {
  loginEmail: "test@example.com",
  loginPassword: "password123",
  userName: "testadmin",
  userEmail: "admin@example.com",
  userPhone: "+1234567890",
  userRole: "ADMIN",
};

let authToken = null;
let testUser = null;

// Generic fetch wrapper
async function apiCall(method, endpoint, body = null, requireAuth = true) {
  const url = `${API_BASE_URL}${endpoint}`;
  const options = {
    method,
    headers: {
      "Content-Type": "application/json",
    },
    timeout: REQUEST_TIMEOUT,
  };

  if (requireAuth && authToken) {
    options.headers["Authorization"] = `Bearer ${authToken}`;
  }

  if (body) {
    options.body = JSON.stringify(body);
  }

  try {
    const response = await fetch(url, options);
    const text = await response.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      data = text;
    }

    return {
      status: response.status,
      ok: response.ok,
      data,
      error: null,
    };
  } catch (error) {
    return {
      status: 0,
      ok: false,
      data: null,
      error: error.message,
    };
  }
}

// Test runner
async function testEndpoint(name, method, endpoint, body = null, requireAuth = true) {
  const test = { name, method, endpoint, status: "UNKNOWN", details: "" };

  const result = await apiCall(method, endpoint, body, requireAuth);

  if (result.error) {
    test.status = "NOT_WORKING";
    test.details = `Network Error: ${result.error}`;
    results.notWorking.push(test);
  } else if (result.ok || result.status === 200 || result.status === 201) {
    test.status = "WORKING";
    test.details = `Status ${result.status}`;
    results.working.push(test);
  } else {
    test.status = "NOT_WORKING";
    test.details = `Status ${result.status}: ${
      result.data?.message || result.data || "Unknown error"
    }`;
    results.notWorking.push(test);
  }

  results.total++;
  console.log(`[${test.status}] ${name} (${method} ${endpoint})`);
  return result;
}

// Main test suite
async function runTests() {
  console.log("Starting API Endpoint Audit...\n");

  try {
    // Test 1: Authentication - Login (public)
    console.log("=== Testing Authentication ===");
    let loginResult = await testEndpoint(
      "Auth: Login",
      "POST",
      "/api/auth/login",
      { email: testData.loginEmail, password: testData.loginPassword },
      false
    );

    // Extract token if login worked
    if (loginResult.ok && loginResult.data?.data?.token) {
      authToken = loginResult.data.data.token;
      testUser = loginResult.data.data;
      console.log("✓ Authentication successful - token obtained\n");
    } else {
      console.log("⚠ Login failed - continuing with limited testing\n");
    }

    // Test 2: Authentication - Register (public)
    await testEndpoint(
      "Auth: Register",
      "POST",
      "/api/auth/register",
      {
        userName: "newuser",
        password: "password123",
        email: "newuser@example.com",
        phone: "+1234567890",
        role: "USER",
      },
      false
    );

    // Test 3-7: Products endpoints
    console.log("\n=== Testing Products ===");
    await testEndpoint("Products: Search", "GET", "/api/products/search", null, authToken ? true : false);
    await testEndpoint("Products: Get by ID", "GET", "/api/products/1001", null, authToken ? true : false);
    await testEndpoint(
      "Products: Create",
      "POST",
      "/api/products?categoryName=Electronics&subCategoryName=Phones&userName=admin",
      {
        productName: "Test Product",
        inventoryCount: 100,
        productDescription: "Test description",
        productSpecifications: "Test specs",
        productPrice: 99.99,
        productImages: "image.jpg",
        productKeyFeatures: "Feature 1, Feature 2",
      },
      authToken ? true : false
    );
    await testEndpoint(
      "Products: Update",
      "PUT",
      "/api/products/1001",
      { productName: "Updated Product", productPrice: 149.99 },
      authToken ? true : false
    );
    await testEndpoint("Products: Delete", "DELETE", "/api/products/1001", null, authToken ? true : false);

    // Test 8-14: Orders endpoints
    console.log("\n=== Testing Orders ===");
    await testEndpoint("Orders: List", "GET", "/api/admin/orders", null, authToken ? true : false);
    await testEndpoint("Orders: Summary", "GET", "/api/admin/orders/summary", null, authToken ? true : false);
    await testEndpoint("Orders: Get by ID", "GET", "/api/admin/orders/1", null, authToken ? true : false);
    await testEndpoint(
      "Orders: Get Tracking",
      "GET",
      "/api/admin/orders/1/tracking",
      null,
      authToken ? true : false
    );
    await testEndpoint(
      "Orders: Get Customer",
      "GET",
      "/api/admin/orders/1/customer",
      null,
      authToken ? true : false
    );
    await testEndpoint(
      "Orders: Update Status",
      "PATCH",
      "/api/admin/orders/1/status",
      { status: "SHIPPED" },
      authToken ? true : false
    );
    await testEndpoint("Orders: Delete", "DELETE", "/api/admin/orders/1", null, authToken ? true : false);

    // Test 15-17: Customers endpoints
    console.log("\n=== Testing Customers ===");
    await testEndpoint("Customers: List", "GET", "/api/admin/customers", null, authToken ? true : false);
    await testEndpoint("Customers: Get by ID", "GET", "/api/admin/customers/1", null, authToken ? true : false);
    await testEndpoint(
      "Customers: Set Status",
      "PATCH",
      "/api/admin/customers/1/status",
      { status: "ACTIVE" },
      authToken ? true : false
    );

    // Test 18-23: Admin Users endpoints
    console.log("\n=== Testing Admin Users ===");
    await testEndpoint("Admin Users: List", "GET", "/api/admin/users", null, authToken ? true : false);
    await testEndpoint(
      "Admin Users: Create",
      "POST",
      "/api/admin/users",
      {
        userName: "newadmin",
        password: "password123",
        email: "newadmin@example.com",
        phone: "+1234567890",
        role: "ADMIN",
      },
      authToken ? true : false
    );
    await testEndpoint(
      "Admin Users: Update",
      "PUT",
      "/api/admin/users/testadmin",
      { email: "updated@example.com", phone: "+9876543210" },
      authToken ? true : false
    );
    await testEndpoint("Admin Users: Delete", "DELETE", "/api/admin/users/testadmin", null, authToken ? true : false);
    await testEndpoint(
      "Admin Users: Suspend",
      "POST",
      "/api/admin/users/testadmin/suspend",
      null,
      authToken ? true : false
    );
    await testEndpoint(
      "Admin Users: Reactivate",
      "POST",
      "/api/admin/users/testadmin/reactivate",
      null,
      authToken ? true : false
    );

    // Test 24-28: Roles endpoints
    console.log("\n=== Testing Roles ===");
    await testEndpoint("Roles: List", "GET", "/api/admin/roles", null, authToken ? true : false);
    await testEndpoint("Roles: Get by ID", "GET", "/api/admin/roles/1", null, authToken ? true : false);
    await testEndpoint(
      "Roles: Create",
      "POST",
      "/api/admin/roles",
      {
        name: "TESTROLE",
        description: "Test role",
        view: true,
        create: true,
        edit: true,
        delete: false,
        export: false,
        approve: false,
      },
      authToken ? true : false
    );
    await testEndpoint(
      "Roles: Update",
      "PUT",
      "/api/admin/roles/1",
      {
        name: "UPDATEDTESTROLE",
        description: "Updated test role",
        view: true,
        create: true,
        edit: true,
        delete: true,
        export: true,
        approve: true,
      },
      authToken ? true : false
    );
    await testEndpoint("Roles: Delete", "DELETE", "/api/admin/roles/1", null, authToken ? true : false);

    // Test 29-30: Reviews endpoints
    console.log("\n=== Testing Reviews ===");
    await testEndpoint("Reviews: List", "GET", "/api/admin/reviews/all", null, authToken ? true : false);
    await testEndpoint("Reviews: Delete", "DELETE", "/api/admin/reviews/1", null, authToken ? true : false);

    // Test 31-35: Sellers endpoints
    console.log("\n=== Testing Sellers ===");
    await testEndpoint(
      "Sellers: Create",
      "POST",
      "/api/sellers",
      {
        userName: "newseller",
        password: "password123",
        email: "seller@example.com",
        phone: "+1234567890",
        role: "SELLER",
      },
      false
    );
    await testEndpoint("Sellers: Get by Email", "GET", "/api/sellers/email/test@example.com", null, authToken ? true : false);
    await testEndpoint(
      "Sellers: Get by Business",
      "GET",
      "/api/sellers/business/TestBusiness",
      null,
      authToken ? true : false
    );
    await testEndpoint(
      "Sellers: Update",
      "PUT",
      "/api/sellers/1",
      { email: "updated@seller.com" },
      authToken ? true : false
    );
    await testEndpoint("Sellers: Delete", "DELETE", "/api/sellers/1", null, authToken ? true : false);

    // Print summary
    console.log("\n" + "=".repeat(60));
    console.log("API AUDIT SUMMARY");
    console.log("=".repeat(60));
    console.log(`Total Endpoints Tested: ${results.total}`);
    console.log(`✓ Working: ${results.working.length}`);
    console.log(`✗ Not Working: ${results.notWorking.length}`);
    console.log("=".repeat(60));

    if (results.notWorking.length > 0) {
      console.log("\nNOT WORKING ENDPOINTS:");
      results.notWorking.forEach((test) => {
        console.log(
          `  ✗ ${test.name} (${test.method} ${test.endpoint})`
        );
        console.log(`    → ${test.details}`);
      });
    }

    console.log("\nWORKING ENDPOINTS:");
    results.working.forEach((test) => {
      console.log(
        `  ✓ ${test.name} (${test.method} ${test.endpoint})`
      );
    });

    process.exit(0);
  } catch (error) {
    console.error("Test suite error:", error);
    process.exit(1);
  }
}

// Run tests
runTests();
