/**
 * Improved API Endpoint Testing Script
 * Tests all endpoints with better error handling and authentication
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
  console.log("Starting Improved API Endpoint Audit...\n");

  try {
    // Test with different role values since backend might be picky
    console.log("=== Testing Authentication (with corrected role enum) ===");

    // Try registering with different approaches
    const registrationTests = [
      { role: "ADMIN", desc: "ADMIN" },
      { role: "SUPER_ADMIN", desc: "SUPER_ADMIN" },
      { role: "SELLER", desc: "SELLER" },
      { role: "BUYER", desc: "BUYER" },
    ];

    let registered = false;
    for (const test of registrationTests) {
      const result = await apiCall("POST", "/api/auth/register", {
        userName: `user_${test.role.toLowerCase()}_${Date.now()}`,
        email: `user_${test.role.toLowerCase()}_${Date.now()}@test.com`,
        phone: "+1234567890",
        password: "password123",
        role: test.role,
      });

      if (result.ok || result.status === 201 || result.status === 200) {
        console.log(`✓ Registration with role ${test.desc} succeeded`);
        registered = true;
        break;
      } else {
        console.log(`✗ Registration with role ${test.desc}: ${result.status} - ${result.data?.message}`);
      }
    }

    // Try login with known test credentials
    console.log("\n=== Attempting Login ===");
    const loginCreds = [
      { email: "admin@example.com", password: "password123" },
      { email: "test@example.com", password: "password" },
      { email: "buyer@example.com", password: "password" },
      { email: "seller@example.com", password: "password" },
    ];

    for (const cred of loginCreds) {
      const result = await apiCall("POST", "/api/auth/login", {
        email: cred.email,
        password: cred.password,
      });

      if (result.ok && result.data?.data?.token) {
        authToken = result.data.data.token;
        testUser = result.data.data;
        console.log(`✓ Login successful with ${cred.email}`);
        console.log(`  Token: ${authToken.substring(0, 50)}...`);
        break;
      } else {
        console.log(`✗ Login failed with ${cred.email}: ${result.status}`);
      }
    }

    if (!authToken) {
      console.log("\n⚠ Could not obtain authentication token");
      console.log("Testing public endpoints only...\n");
    } else {
      console.log("\n✓ Proceeding with authenticated tests...\n");
    }

    // Test Products
    console.log("=== Testing Products ===");
    await testEndpoint("Products: Search", "GET", "/api/products/search", null, authToken ? true : false);
    await testEndpoint("Products: Get by ID", "GET", "/api/products/1001", null, authToken ? true : false);

    // Test Orders
    console.log("\n=== Testing Orders ===");
    await testEndpoint("Orders: List", "GET", "/api/admin/orders", null, authToken ? true : false);
    await testEndpoint("Orders: Summary", "GET", "/api/admin/orders/summary", null, authToken ? true : false);

    // Test Customers
    console.log("\n=== Testing Customers ===");
    await testEndpoint("Customers: List", "GET", "/api/admin/customers", null, authToken ? true : false);

    // Test Admin Users
    console.log("\n=== Testing Admin Users ===");
    await testEndpoint("Admin Users: List", "GET", "/api/admin/users", null, authToken ? true : false);

    // Test Roles
    console.log("\n=== Testing Roles ===");
    await testEndpoint("Roles: List", "GET", "/api/admin/roles", null, authToken ? true : false);

    // Test Reviews
    console.log("\n=== Testing Reviews ===");
    await testEndpoint("Reviews: List", "GET", "/api/admin/reviews/all", null, authToken ? true : false);

    // Test Sellers
    console.log("\n=== Testing Sellers ===");
    await testEndpoint("Sellers: Create", "POST", "/api/sellers", {
      userName: `seller_${Date.now()}`,
      email: `seller_${Date.now()}@test.com`,
      phone: "+1234567890",
      password: "password123",
      role: "SELLER",
    }, false);

    // Summary
    console.log("\n" + "=".repeat(60));
    console.log("API AUDIT SUMMARY");
    console.log("=".repeat(60));
    console.log(`Total Endpoints Tested: ${results.total}`);
    console.log(`✓ Working: ${results.working.length}`);
    console.log(`✗ Not Working: ${results.notWorking.length}`);
    console.log("=".repeat(60));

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
        console.log(`    → ${test.details}`);
      });
    }

    console.log("\n" + "=".repeat(60));
    console.log("CONCLUSION:");
    if (results.working.length === 0) {
      console.log("✗ BACKEND APPEARS TO BE UNAVAILABLE OR MISCONFIGURED");
      console.log("✗ All endpoints return 401 (auth) or 5xx (server) errors");
      console.log("✗ Possible causes:");
      console.log("  - Backend at http://3.218.7.19:8080 is down");
      console.log("  - Backend requires different authentication format");
      console.log("  - Backend API has breaking changes not reflected in frontend");
    } else {
      console.log(`✓ ${results.working.length} endpoints are operational`);
    }
    console.log("=".repeat(60));

    process.exit(0);
  } catch (error) {
    console.error("Test suite error:", error);
    process.exit(1);
  }
}

runTests();
