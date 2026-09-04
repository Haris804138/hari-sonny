/**
 * API Audit Final Pass - Correct handling of responses
 */

const API_BASE_URL = "http://3.218.7.19:8080";
const VALID_PASSWORD = "TestPass123!";

const results = {
  working: [],
  notWorking: [],
  total: 0,
};

let authToken = null;

async function apiCall(method, endpoint, body = null, requireAuth = true) {
  const url = `${API_BASE_URL}${endpoint}`;
  const options = {
    method,
    headers: {
      "Content-Type": "application/json",
    },
    timeout: 15000,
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

async function testEndpoint(name, method, endpoint, body = null, requireAuth = true, silent = false) {
  const test = { name, method, endpoint, status: "UNKNOWN", details: "" };

  const result = await apiCall(method, endpoint, body, requireAuth);

  if (result.error) {
    test.status = "NOT_WORKING";
    test.details = `Network Error: ${result.error}`;
    results.notWorking.push(test);
  } else if (result.ok) {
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
  if (!silent) {
    console.log(`[${test.status}] ${name} (${method} ${endpoint})`);
  }
  return result;
}

async function runTests() {
  console.log("Starting API Endpoint Audit - Final Pass\n");
  console.log("Password format: " + VALID_PASSWORD + "\n");

  try {
    // Step 1: Register a new user
    console.log("=== Step 1: User Registration ===");
    const uniqueEmail = `testuser_${Date.now()}@example.com`;
    const uniqueUserName = `testuser_${Date.now()}`;

    const registerResult = await apiCall("POST", "/api/auth/register", {
      userName: uniqueUserName,
      email: uniqueEmail,
      phone: "+1234567890",
      password: VALID_PASSWORD,
      role: "ADMIN",
    });

    console.log(`Registration Response Status: ${registerResult.status}`);
    console.log(`Registration Success: ${registerResult.ok}`);
    if (registerResult.data?.message) {
      console.log(`Message: ${registerResult.data.message}`);
    }
    console.log(`Full Response:`, JSON.stringify(registerResult.data, null, 2));

    // Step 2: Try to login with the newly registered user
    console.log("\n=== Step 2: Login with Registered Account ===");
    const loginResult = await apiCall("POST", "/api/auth/login", {
      email: uniqueEmail,
      password: VALID_PASSWORD,
    });

    console.log(`Login Response Status: ${loginResult.status}`);
    console.log(`Login Success: ${loginResult.ok}`);
    if (loginResult.data?.message) {
      console.log(`Message: ${loginResult.data.message}`);
    }

    if (loginResult.ok && loginResult.data?.data?.token) {
      authToken = loginResult.data.data.token;
      console.log(`✓ Token obtained: ${authToken.substring(0, 50)}...`);
    } else {
      console.log(`✗ No token in response`);
      console.log(`Full Response:`, JSON.stringify(loginResult.data, null, 2));
    }

    // If we got a token, test endpoints
    if (authToken) {
      console.log("\n=== Step 3: Testing Protected Endpoints ===");
      
      // Test Products
      await testEndpoint("Products: Search", "GET", "/api/products/search", null, true);
      await testEndpoint("Products: Get by ID", "GET", "/api/products/1001", null, true);
      
      // Test Orders
      await testEndpoint("Orders: List", "GET", "/api/admin/orders", null, true);
      await testEndpoint("Orders: Summary", "GET", "/api/admin/orders/summary", null, true);
      
      // Test Customers
      await testEndpoint("Customers: List", "GET", "/api/admin/customers", null, true);
      
      // Test Admin Users
      await testEndpoint("Admin Users: List", "GET", "/api/admin/users", null, true);
      
      // Test Roles
      await testEndpoint("Roles: List", "GET", "/api/admin/roles", null, true);
      
      // Test Reviews
      await testEndpoint("Reviews: List", "GET", "/api/admin/reviews/all", null, true);
    }

    // Test public endpoints (no auth needed)
    console.log("\n=== Step 4: Testing Public Endpoints ===");
    await testEndpoint("Sellers: Create", "POST", "/api/sellers", {
      userName: `seller_${Date.now()}`,
      email: `seller_${Date.now()}@test.com`,
      phone: "+1234567890",
      password: VALID_PASSWORD,
      role: "SELLER"
    }, false);

    // Summary
    console.log("\n" + "=".repeat(70));
    console.log("API AUDIT SUMMARY");
    console.log("=".repeat(70));
    console.log(`Total Endpoints Tested: ${results.total}`);
    console.log(`✓ Working: ${results.working.length}`);
    console.log(`✗ Not Working: ${results.notWorking.length}`);
    console.log("=".repeat(70));

    if (results.working.length > 0) {
      console.log("\n✓ WORKING ENDPOINTS:");
      results.working.forEach((test) => {
        console.log(`  ✓ ${test.name} (${test.method} ${test.endpoint})`);
      });
    }

    if (results.notWorking.length > 0) {
      console.log("\n✗ NOT WORKING ENDPOINTS:");
      results.notWorking.forEach((test) => {
        console.log(`  ✗ ${test.name} (${test.method} ${test.endpoint})`);
        console.log(`    Error: ${test.details}`);
      });
    }

    console.log("\n" + "=".repeat(70));

    process.exit(0);
  } catch (error) {
    console.error("Test suite error:", error);
    process.exit(1);
  }
}

runTests();
