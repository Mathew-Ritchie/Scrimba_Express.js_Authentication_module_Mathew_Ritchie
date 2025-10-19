import validator from "validator";
import { getDBConnection } from "../db/db.js";

export async function registerUser(req, res) {
  const { name, email, username, password } = req.body;
  // Validate presence of all fields
  if (!name || !email || !username || !password) {
    return res.status(400).json({ error: "All fields are required." });
  }

  // Trim whitespace
  const trimmedName = name.trim();
  const trimmedUsername = username.trim();
  const trimmedEmail = email.trim();

  // Validate username with regex
  const usernameRegex = /^[a-zA-Z0-9_-]{1,20}$/;
  if (!usernameRegex.test(trimmedUsername)) {
    return res.status(400).json({ error: "Username contains invalid characters or is too long." });
  }
  // Validate email format using Validator package
  if (!validator.isEmail(email)) {
    return res.status(400).json({ error: "Invalid email format." });
  }

  // Check for existing user
  try {
    const db = await getDBConnection();

    const existingUser = await db.get("SELECT * FROM users WHERE email = ? OR username = ?", [
      trimmedEmail,
      trimmedUsername,
    ]);

    if (existingUser) {
      return res.status(409).json({ error: "Email or username already in use." });
    }

    await db.run("INSERT INTO users (name, email, username, password) VALUES (?, ?, ?, ?)", [
      trimmedName,
      trimmedEmail,
      trimmedUsername,
      password,
    ]);

    await db.close();

    res.status(201).json({ message: "User registered" });
  } catch (err) {
    console.error("Registration error:", err.message);
    res.status(500).json({ error: "Registration failed. Please try again." });
  }
}
