const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
  // 1️⃣ Get the token from the Authorization header
  const authHeader = req.header("Authorization");
  const token = authHeader && authHeader.split(" ")[1]; // Bearer <token>

  if (!token) {
    return res.status(401).json({ msg: "No token provided. Authorization denied." });
  }

  try {
    // 2️⃣ Verify the token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 3️⃣ Attach the user as an object with _id
    req.user = { _id: decoded.id };

    next();
  } catch (err) {
    console.error("JWT verification error:", err.message);
    res.status(401).json({ msg: "Invalid or expired token." });
  }
};

module.exports = auth;
