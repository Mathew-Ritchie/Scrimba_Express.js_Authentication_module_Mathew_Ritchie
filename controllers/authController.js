import validator from "validator";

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
  // Proceed with user registration logic (e.g., hashing password, storing in DB)
  res.status(201).json({ message: "User registered successfully." });

  console.log(req.body);
}

/*
Challenge:
1. Validate the incoming user data.
  - Make sure all fields are present.
  - Remove any whitespace where appropriate.
  - Use regex /^[a-zA-Z0-9_-]{1,20}$/ to check the username contains only the allowed characters.
  - Use the Validator package to check the email format is valid.

If fields are not present, the username uses disallowed characters, or the email address is not of a valid format, end the response with a suitable code and send an error object with a suitable message. For example:
   
   { error: 'All fields are required.' }

  - Test with console.logs.

hint.md for help!
*/
