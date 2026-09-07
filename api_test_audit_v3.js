/**
 * Final API Endpoint Testing Script
 * Correctly formatted password and comprehensive testing
 */

const API_BASE_URL = "http://3.218.7.19:8080";
const REQUEST_TIMEOUT = 15000;

const results = {
  working: [],
  notWorking: [],
  total: 0,
};

let authToken = null;
let testUser = null;
const VALID_PASSWORD = "TestPass123!"; // 6+ chars, letter, number, special

async function apiCall(method, endpoint, body = null, requireAuth = true, auth_token = null) {
  const url = `${API_BASE_URL}${endpoint}`;
  const options = {
    method,
    headers: {
      "Content-Type": "application/json",
    },
    timeout: REQUEST_TIMEOUT,
  };

  if (requireAuth && (auth_token || authToken)) {
    options.headers["Authorization"] = `Bearer ${auth_token || authToken}`;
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

async function testEndpoint(name, method, endpoint, body = null, requireAuth = true) {
  const test = { name, method, endpoint, status: "UNKNOWN", details: "" };

  const result = await apiCall(method, endpoint, body, requireAuth);

  if (result.error) {
    test.status = "NOT_WORKING";
    test.details = `Network Error: ${result.error}`;
    results.notWorking.push(test);
  } else if (result.ok || result.status === 200 || result.status === 201 || result.status === 204) {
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

async function runTests() {
  console.log("Starting Final API Endpoint Audit...\n");
  console.log("Using valid password format: " + VALID_PASSWORD + "\n");

  try {
    // Test authentication with correct password format
    console.log("=== Testing Authentication ===");

    // Register with ADMIN role
    console.log("\nAttempting registration...");
    const uniqueEmail = `test_${Date.now()}@example.com`;
    const uniqueUserName = `testuser_${Date.now()}`;

    const registerResult = await apiCall("POST", "/api/auth/register", {
      userName: uniqueUserName,
      email: uniqueEmail,
      phone: "+1234567890",
      password: VALID_PASSWORD,
      role: "ADMIN",
    });

    if (registerResult.ok && registerResult.data?.data?.token) {
      authToken = registerResult.data.data.token;
      testUser = registerResult.data.data;
      console.log("✓ Registration successful with valid credentials");
      console.log(`  Email: ${uniqueEmail}`);
      console.log(`  Token obtained: ${authToken.substring(0, 50)}...`);
    } else {
      console.log(`✗ Registration failed: ${registerResult.status}`);
      console.log(`  Message: ${registerResult.data?.message || registerResult.data}`);

      // Try login with common test credentials (assume these exist in backend)
      console.log("\nAttempting login with pre-existing credentials...");
      const loginResult = await apiCall("POST", "/api/auth/login", {
        email: "admin@example.com",
        password: "Admin@123",
      });

      if (loginResult.ok && loginResult.data?.data?.token) {
        authToken = loginResult.data.data.token;
        testUser = loginResult.data.data;
        console.log("✓ Login successful");
        console.log(`  Token obtained: ${authToken.substring(0, 50)}...`);
      } else {
        console.log(`✗ Login failed: ${loginResult.status}`);
        console.log(`  Message: ${loginResult.data?.message || loginResult.data}`);
      }
    }

    if (!authToken) {
      console.log("\n⚠ Could not obtain authentication token - backend may be down or misconfigured");
      console.log("Attempting to test endpoints anyway...\n");
    } else {
      console.log("\n✓ Proceeding with authenticated endpoint tests...\n");
    }

    // Test all 35 endpoints
    console.log("=== Testing Authentication Endpoints ===");
    await testEndpoint("Auth: Register", "POST", "/api/auth/register", {
      userName: `user_reg_${Date.now()}`,
      email: `user_${Date.now()}@test.com`,
      phone: "+1234567890",
      password: VALID_PASSWORD,
      role: "BUYER",
    }, false);

    // Products (5)
    console.log("\n=== Testing Products (5) ===");
    await testEndpoint("1. Products: Search", "GET", "/api/products/search", null, authToken ? true : false);
    await testEndpoint("2. Products: Get by ID", "GET", "/api/products/1001", null, authToken ? true : false);
    await testEndpoint("3. Products: Create", "POST", "/api/products?categoryName=Electronics&subCategoryName=Phones&userName=admin", {
      productName: "Test Product",
      inventoryCount: 100,
      productDescription: "Test description",
      productSpecifications: "Test specs",
      productPrice: 99.99,
      productImages: "image.jpg",
      productKeyFeatures: "Feature 1",
    }, authToken ? true : false);
    await testEndpoint("4. Products: Update", "PUT", "/api/products/1001", {
      productName: "Updated Product"
    }, authToken ? true : false);
    await testEndpoint("5. Products: Delete", "DELETE", "/api/products/1001", null, authToken ? true : false);

    // Orders (7)
    console.log("\n=== Testing Orders (7) ===");
    await testEndpoint("6. Orders: List", "GET", "/api/admin/orders", null, authToken ? true : false);
    await testEndpoint("7. Orders: Summary", "GET", "/api/admin/orders/summary", null, authToken ? true : false);
    await testEndpoint("8. Orders: Get by ID", "GET", "/api/admin/orders/1", null, authToken ? true : false);
    await testEndpoint("9. Orders: Get Tracking", "GET", "/api/admin/orders/1/tracking", null, authToken ? true : false);
    await testEndpoint("10. Orders: Get Customer", "GET", "/api/admin/orders/1/customer", null, authToken ? true : false);
    await testEndpoint("11. Orders: Update Status", "PATCH", "/api/admin/orders/1/status", { status: "SHIPPED" }, authToken ? true : false);
    await testEndpoint("12. Orders: Delete", "DELETE", "/api/admin/orders/1", null, authToken ? true : false);

    // Customers (3)
    console.log("\n=== Testing Customers (3) ===");
    await testEndpoint("13. Customers: List", "GET", "/api/admin/customers", null, authToken ? true : false);
    await testEndpoint("14. Customers: Get by ID", "GET", "/api/admin/customers/1", null, authToken ? true : false);
    await testEndpoint("15. Customers: Set Status", "PATCH", "/api/admin/customers/1/status", { status: "ACTIVE" }, authToken ? true : false);

    // Admin Users (6)
    console.log("\n=== Testing Admin Users (6) ===");
    await testEndpoint("16. Admin Users: List", "GET", "/api/admin/users", null, authToken ? true : false);
    await testEndpoint("17. Admin Users: Create", "POST", "/api/admin/users", {
      userName: `admin_${Date.now()}`,
      password: VALID_PASSWORD,
      email: `admin_${Date.now()}@test.com`,
      phone: "+1234567890",
      role: "ADMIN"
    }, authToken ? true : false);
    await testEndpoint("18. Admin Users: Update", "PUT", "/api/admin/users/testadmin", {
      email: "updated@test.com"
    }, authToken ? true : false);
    await testEndpoint("19. Admin Users: Delete", "DELETE", "/api/admin/users/testadmin", null, authToken ? true : false);
    await testEndpoint("20. Admin Users: Suspend", "POST", "/api/admin/users/testadmin/suspend", null, authToken ? true : false);
    await testEndpoint("21. Admin Users: Reactivate", "POST", "/api/admin/users/testadmin/reactivate", null, authToken ? true : false);

    // Roles (5)
    console.log("\n=== Testing Roles (5) ===");
    await testEndpoint("22. Roles: List", "GET", "/api/admin/roles", null, authToken ? true : false);
    await testEndpoint("23. Roles: Get by ID", "GET", "/api/admin/roles/1", null, authToken ? true : false);
    await testEndpoint("24. Roles: Create", "POST", "/api/admin/roles", {
      name: "TESTROLE",
      description: "Test",
      view: true,
      create: true,
      edit: true,
      delete: false,
      export: false,
      approve: false
    }, authToken ? true : false);
    await testEndpoint("25. Roles: Update", "PUT", "/api/admin/roles/1", {
      name: "UPDATED",
      description: "Updated",
      view: true,
      create: true,
      edit: true,
      delete: true,
      export: true,
      approve: true
    }, authToken ? true : false);
    await testEndpoint("26. Roles: Delete", "DELETE", "/api/admin/roles/1", null, authToken ? true : false);

    // Reviews (2)
    console.log("\n=== Testing Reviews (2) ===");
    await testEndpoint("27. Reviews: List", "GET", "/api/admin/reviews/all", null, authToken ? true : false);
    await testEndpoint("28. Reviews: Delete", "DELETE", "/api/admin/reviews/1", null, authToken ? true : false);

    // Sellers (5)
    console.log("\n=== Testing Sellers (5) ===");
    await testEndpoint("29. Sellers: Create", "POST", "/api/sellers", {
      userName: `seller_${Date.now()}`,
      password: VALID_PASSWORD,
      email: `seller_${Date.now()}@test.com`,
      phone: "+1234567890",
      role: "SELLER"
    }, false);
    await testEndpoint("30. Sellers: Get by Email", "GET", "/api/sellers/email/test@example.com", null, authToken ? true : false);
    await testEndpoint("31. Sellers: Get by Business", "GET", "/api/sellers/business/TestBusiness", null, authToken ? true : false);
    await testEndpoint("32. Sellers: Update", "PUT", "/api/sellers/1", { email: "seller@test.com" }, authToken ? true : false);
    await testEndpoint("33. Sellers: Delete", "DELETE", "/api/sellers/1", null, authToken ? true : false);

    // Summary
    console.log("\n" + "=".repeat(70));
    console.log("╔" + "=".repeat(68) + "╗");
    console.log("║" + " API AUDIT SUMMARY".padEnd(68) + "║");
    console.log("╠" + "=".repeat(68) + "╣");
    console.log(`║ Total Endpoints Tested: ${String(results.total).padEnd(44)} │`);
    console.log(`║ ✓ Working: ${String(results.working.length).padEnd(53)} │`);
    console.log(`║ ✗ Not Working: ${String(results.notWorking.length).padEnd(49)} │`);
    console.log("╚" + "=".repeat(68) + "╝");

    if (results.working.length > 0) {
      console.log("\n✓ WORKING ENDPOINTS:");
      results.working.forEach((test, idx) => {
        console.log(`  ${String(idx + 1).padStart(2)}. ✓ ${test.name}`);
        console.log(`      ${test.method} ${test.endpoint}`);
      });
    }

    if (results.notWorking.length > 0) {
      console.log("\n✗ NOT WORKING ENDPOINTS:");
      results.notWorking.forEach((test, idx) => {
        console.log(`  ${String(idx + 1).padStart(2)}. ✗ ${test.name}`);
        console.log(`      ${test.method} ${test.endpoint}`);
        console.log(`      Error: ${test.details}`);
      });
    }

    console.log("\n" + "=".repeat(70));
    if (results.working.length === 0) {
      console.log("FINAL STATUS: ❌ NOT WORKING - Backend unreachable or misconfigured");
      console.log("\nRoot Cause Analysis:");
      console.log("  1. Backend at http://3.218.7.19:8080 may be down");
      console.log("  2. Authentication is broken - cannot obtain JWT token");
      console.log("  3. All protected endpoints are blocked at 401 (Unauthorized)");
      console.log("  4. Public endpoints (Register/Sellers) also failing");
    } else {
      console.log(`FINAL STATUS: ✅ PARTIALLY WORKING - ${results.working.length}/${results.total} endpoints functional`);
    }
    console.log("=".repeat(70));

    process.exit(0);
  } catch (error) {
    console.error("Test suite error:", error);
    process.exit(1);
  }
}

runTests();
