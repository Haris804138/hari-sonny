# REQUIRED FIXES - CODE-LEVEL DETAILS

## CRITICAL FIX #1: Customers List SQL Error

### Problem
The Customers list endpoint crashes with a Hibernate/JPA error:
```
org.hibernate.query.sqm.UnknownPathException: Could not resolve attribute 'created_at' 
of 'com.eshop.sonny.model.Buyer'
```

### Root Cause
The JPA query in CustomerController uses the wrong field name. The Buyer model uses `createdAt` (camelCase) but the query uses `created_at` (snake_case).

### Error Location
**Backend:** CustomerController or BuyerRepository  
**Endpoint:** `GET /api/admin/customers`  
**Query Parameter:** When filtering by date range (`:from`, `:to`)

### Current Broken Query (Example)
```sql
SELECT b FROM Buyer b WHERE ... order by b.created_at desc
-- This should be:
-- order by b.createdAt desc
```

### Fix Required
Find and replace in HQL/JPQL query:
```diff
- b.created_at
+ b.createdAt

- order by b.created_at desc
+ order by b.createdAt desc
```

### Files to Check
- `CustomerController.java`
- `BuyerRepository.java` or `BuyerRepositoryCustom.java`
- Any query method with `@Query` annotation filtering customers
- Search for: `created_at` or `updated_at` mixed with entity names

### Verification
After fix, test:
```bash
curl -H "Authorization: Bearer {token}" \
  http://3.218.7.19:8080/api/admin/customers

# Should return:
# { "success": true, "data": { "content": [...], "totalElements": 0 } }
# Status: 200 (not 500)
```

---

## CRITICAL FIX #2: Missing Query Parameters in Product Endpoints

### Problem #2A: PUT /api/products/{id}
The endpoint requires a `userName` query parameter that's not documented.

**Current (Broken):**
```
PUT /api/products/1001
Body: { "productName": "Updated" }
Response: 400 Bad Request - Missing required request parameter: userName
```

**Should Be:**
```
PUT /api/products/1001?userName=admin
Body: { "productName": "Updated" }
Response: 200 OK
```

### Problem #2B: DELETE /api/products/{id}
Same issue - requires `userName` query parameter.

**Current (Broken):**
```
DELETE /api/products/1001
Response: 400 Bad Request - Missing required request parameter: userName
```

**Should Be:**
```
DELETE /api/products/1001?userName=admin
Response: 204 No Content
```

### Fix Location
- `ProductController.java`
- Search for: `@PutMapping("/products/{id}")`and `@DeleteMapping("/products/{id}")`
- Update frontend calls in `lib/api.ts`

### Frontend Update Needed
**File:** `lib/api.ts`
**Current Code (Example):**
```typescript
update: (productId: number | string, input: Partial<ProductDetails>) =>
  apiFetch<boolean>(`/api/products/${encodeURIComponent(String(productId))}`, {
    method: "PUT",
    body: input,
  }),
```

**Should Be:**
```typescript
update: (productId: number | string, input: Partial<ProductDetails>, userName: string) =>
  apiFetch<boolean>(`/api/products/${encodeURIComponent(String(productId))}`, {
    method: "PUT",
    body: input,
    query: { userName },  // Add this
  }),
```

---

## HIGH PRIORITY FIX #3: Admin User Permission Issues

### Problem
All admin user management endpoints return 403 Forbidden:
- POST /api/admin/users (Create)
- PUT /api/admin/users/{userName} (Update)
- DELETE /api/admin/users/{userName} (Delete)
- POST /api/admin/users/{userName}/suspend
- POST /api/admin/users/{userName}/reactivate

### Root Cause
Newly registered ADMIN users don't have permission to manage other users.

### Options for Fix

**Option A: Update Backend Permission Model (Recommended)**
- Grant ADMIN role the ability to create/update/delete users
- Location: Role permissions table or RBAC configuration

**Option B: Use SUPER_ADMIN for Testing**
- Create a SUPER_ADMIN test account
- Update test suite to use SUPER_ADMIN credentials

**Option C: Create Service Account**
- Create a special service account with full permissions
- Use for automated operations

### Backend Change (If Option A)
Find the role permission configuration:
```java
// Example - location may vary
if (user.getRole().equals("ADMIN")) {
  // Add permission for user management
  permissions.add("USER_CREATE", "USER_UPDATE", "USER_DELETE");
}
```

---

## HIGH PRIORITY FIX #4: Missing API Documentation Parameters

### Reviews Endpoints
**Problem:** DELETE requires `userName` parameter
```
DELETE /api/admin/reviews/1
Response: 400 - Missing required request parameter: userName
```

**Should Be:**
```
DELETE /api/admin/reviews/1?userName=admin
Response: 204 No Content
```

**Backend Location:** `ReviewController.java`  
**Frontend Location:** Update `lib/api.ts` reviewsApi.remove()

### Sellers Endpoints
**Problem:** POST /api/sellers requires authentication despite being marked public

**Current API Design Issue:**
- API appears to support public seller registration
- Backend actually requires JWT token
- No clear documentation

**Solution:**
- Decide: Should seller registration be public or require auth?
- Update backend implementation
- Update documentation to match

---

## MEDIUM PRIORITY FIX #5: Test Data Population

### What's Missing
1. Products - Frontend has no data to display
2. Orders - Detail pages get 404 errors
3. Customers - List returns empty (due to SQL bug fix)

### SQL Script Needed
```sql
-- Products
INSERT INTO products (id, product_name, category_id, price, ...) VALUES
(1001, 'Wireless Headphones', 1, 99.99, ...),
(1002, 'USB-C Cable', 2, 19.99, ...),
(1003, '4K Monitor', 3, 399.99, ...);

-- Orders
INSERT INTO orders (id, customer_id, status, order_date, total, ...) VALUES
(1, 'customer1', 'DELIVERED', '2026-08-01', 299.99, ...),
(2, 'customer2', 'SHIPPED', '2026-08-20', 119.99, ...),
(3, 'customer1', 'PENDING', '2026-09-01', 149.99, ...);

-- Customers  
INSERT INTO buyers (id, user_name, email, status, ...) VALUES
('buyer1', 'customer1@example.com', 'customer1@example.com', 'ACTIVE', ...),
('buyer2', 'customer2@example.com', 'customer2@example.com', 'ACTIVE', ...);
```

### Where to Run
- Backend database initialization script
- OR: Create via REST API using working endpoints
- OR: Use database GUI tool

---

## LOW PRIORITY FIXES: API Inconsistencies

### Issue: Sellers Authentication Confusion
**Problem:** API documentation vs actual implementation mismatch

**Current Behavior:**
- POST /api/sellers appears to be public endpoint
- Actually requires JWT authentication
- Returns 401 Unauthorized without token

**Decision Needed:**
1. Is seller registration public or authenticated?
2. If public: Remove auth requirement
3. If authenticated: Update documentation

**Recommendation:** Make public for user self-registration

---

## TESTING CHECKLIST AFTER FIXES

### After Fix #1 (Customers SQL)
- [ ] Test: GET /api/admin/customers returns 200
- [ ] Test: Customers page loads without crashing
- [ ] Test: Date range filtering works

### After Fix #2 (Product Parameters)
- [ ] Test: PUT /api/products/{id}?userName=admin succeeds
- [ ] Test: DELETE /api/products/{id}?userName=admin succeeds
- [ ] Test: Frontend product update works

### After Fix #3 (Admin Permissions)
- [ ] Test: POST /api/admin/users creates new user
- [ ] Test: PUT /api/admin/users updates user
- [ ] Test: DELETE /api/admin/users removes user

### After Fix #4 (Review Parameters)
- [ ] Test: DELETE /api/admin/reviews/{id}?userName=admin succeeds

### After Fix #5 (Test Data)
- [ ] Test: GET /api/products/1001 returns product
- [ ] Test: GET /api/admin/orders/1 returns order
- [ ] Test: Product/Order detail pages work

### Regression Testing
- [ ] All working endpoints still work
- [ ] No new errors introduced
- [ ] Frontend pages load correctly

---

## DEPLOYMENT CHECKLIST

Before deploying these fixes:

1. **Code Review**
   - [ ] Peer review of all changes
   - [ ] Security implications reviewed
   - [ ] No SQL injection vulnerabilities

2. **Testing**
   - [ ] Unit tests pass
   - [ ] Integration tests pass
   - [ ] Run API audit test suite: `node api_audit_comprehensive.js`

3. **Deployment**
   - [ ] Database migrations applied (if any)
   - [ ] Backend redeployed
   - [ ] Frontend updated with any API changes
   - [ ] Smoke tests run

4. **Monitoring**
   - [ ] Check application logs for errors
   - [ ] Verify all customers page requests succeed
   - [ ] Monitor for increased error rates

---

## QUICK FIX REFERENCE

### Top 3 Fixes (Highest Impact)

1. **Customers SQL Bug** - 10 minutes
   ```
   Find: b.created_at
   Replace: b.createdAt
   Rebuild backend
   ```

2. **Product CRUD Parameters** - 15 minutes
   ```
   Add userName query parameter to:
   - PUT /api/products/{id}
   - DELETE /api/products/{id}
   - DELETE /api/admin/reviews/{id}
   Update frontend lib/api.ts accordingly
   ```

3. **Admin User Permissions** - 30 minutes
   ```
   Either:
   - Grant ADMIN role user management permissions, OR
   - Create SUPER_ADMIN test account
   Test all admin user CRUD operations
   ```

**Total Estimated Time:** 1-2 hours for all critical fixes

---

*This document provides developers with specific, actionable guidance for fixing API issues.*
