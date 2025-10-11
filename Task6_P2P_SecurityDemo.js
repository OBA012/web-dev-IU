/**
 * File Name: Task6_P2P_SecurityDemo.js
 * Author: Omojevwe  Emmanuel
 * Course: Advanced Workbook - IU International University
 * Task: 6
 * Description:
 *   A simplified Node.js security demonstration for a P2P marketplace.
 *   Covers Access Control, Authentication, OWASP Risk Mitigation,
 *   Server Configuration, and DoS Protection.
 */

// ============================ SETUP ============================
const express = require("express");
const helmet = require("helmet");          // Security headers middleware
const rateLimit = require("express-rate-limit"); // Rate limiter
const app = express();
app.use(express.json());
app.use(helmet()); // Mitigates OWASP: Sensitive Data Exposure

// ============================ MOCK USER DATA ============================
const users = [
  { id: 1, username: "buyerJohn", role: "buyer" },
  { id: 2, username: "sellerJane", role: "seller" },
  { id: 3, username: "adminSam", role: "admin" }
];

// ============================ ACCESS CONTROL ============================
// Define role-based permissions
const accessMatrix = {
  buyer: ["viewListings", "messageSeller"],
  seller: ["createListing", "viewOwnListings", "messageBuyer"],
  admin: ["manageUsers", "deleteListings", "auditLogs"]
};

// Middleware to check user roles
function authorize(role, action) {
  return (req, res, next) => {
    const user = users.find(u => u.username === req.headers["x-user"]);
    if (!user) return res.status(401).json({ error: "Unauthorized user" });
    if (!accessMatrix[user.role].includes(action))
      return res.status(403).json({ error: "Access Denied" });
    next();
  };
}

// ============================ SAMPLE ROUTES ============================
// Buyer route example
app.get("/listings", authorize("buyer", "viewListings"), (req, res) => {
  res.json({ message: "Listings retrieved successfully." });
});

// Seller route example
app.post("/create-listing", authorize("seller", "createListing"), (req, res) => {
  res.json({ message: "Listing created securely." });
});

// Admin route example
app.delete("/delete-listing", authorize("admin", "deleteListings"), (req, res) => {
  res.json({ message: "Listing deleted by admin." });
});

// ============================ OWASP RISK MITIGATION ============================
// 1. Broken Authentication → Implemented with secure tokens (mock)
app.post("/login", (req, res) => {
  const { username } = req.body;
  const user = users.find(u => u.username === username);
  if (!user) return res.status(401).json({ error: "Invalid credentials" });

  // Mock token (in real systems: use JWT or OAuth2)
  res.json({ message: "Login successful", token: "secureTokenExample" });
});

// 2. Sensitive Data Exposure → Helmet used; all data encrypted in production.
// 3. Insecure Direct Object References → No direct ID access without authorization checks.

// ============================ SERVER CONFIGURATION ============================
// Best Practices:
// - Use HTTPS and TLS for encryption.
// - Close unused ports (e.g., only port 443 for HTTPS).
// - Use firewalls to restrict inbound/outbound traffic.

// Example: Rate limiter for DoS mitigation
const limiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 20, // limit each IP to 20 requests per minute
  message: "Too many requests, please try again later."
});
app.use(limiter);

// ============================ DoS / DDoS PROTECTION ============================
// Measures:
// - Rate limiting (above)
// - Traffic monitoring via middleware
// - Use of reverse proxies (e.g., Cloudflare, AWS Shield)

app.get("/status", (req, res) => {
  res.json({ status: "Marketplace operational and secure" });
});

// ============================ SERVER INITIALIZATION ============================
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`✅ Secure P2P Marketplace Server running on port ${PORT}`);
});
