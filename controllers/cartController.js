import { getDBConnection } from "../db/db.js";

export async function addToCart(req, res) {
  const db = await getDBConnection();

  const productId = parseInt(req.body.productId, 10);

  if (isNaN(productId)) {
    return res.status(400).json({ error: "Invalid product ID" });
  }

  const userId = req.session.userId;

  const existingItem = await db.get(
    "SELECT * FROM cart_items WHERE user_id = ? AND product_id = ?",
    [userId, productId]
  );

  if (existingItem) {
    await db.run("UPDATE cart_items SET quantity = quantity + 1 WHERE id = ?", [existingItem.id]);
  } else {
    await db.run("INSERT INTO cart_items (user_id, product_id, quantity) VALUES (?, ?, 1)", [
      userId,
      productId,
    ]);
  }
  res.json({ message: "Added to cart" });
}

export async function getCartCount(req, res) {
  const db = await getDBConnection();

  const totalCount = await db.get(
    "SELECT SUM(quantity) as itemsTotal FROM cart_items WHERE user_id = ?",
    [req.session.userId]
  );

  res.json({ totalItems: result.totalItems || 0 });
}

export async function getAll(req, res) {
  // Don't touch this code!
  if (!req.session.userId) {
    return res.json({ err: "not logged in" });
  }

  const db = await getDBConnection();

  /*
Challenge: 

1. When a logged-in user clicks the cart icon, they will be redirected to the cart.html page. To render the user's cart, the frontend needs to get an array of objects similar to the example below when it makes a GET request to the /api/cart endpoint. Important: this array should be sent in a JSON object with the key 'items'.

[
  {
    cartItemId: 4,
    quantity: 2,
    title: 'Selling Dogma',
    artist: 'The Clouds',
    price: 44.99
  },
  {
    cartItemId: 5,
    quantity: 1,
    title: 'Midnight Parallels',
    artist: 'Neon Grove',
    price: 40.99
  }
]

The frontend JS has been done for you.

Ignore frontend console errors for now!
 
For testing, log in with:
Username: test
Password: test

Then click the cart icon to go to the cart page. You should see the user’s items.

Loads of help in hint.md

Your SQL querey needs to do this:

    Look in the cart_items table for all rows that belong to the logged-in user (user_id = ?).

    For each of those cart items:
        Join with the products table using the product_id to get details about the product.
    
    Return a list of items including:
        The cart item’s ID (cartItemId)
        The quantity of that product in the cart
        The product's title, artist, and price

Take the result of that SQL query (which will be ab array) and send it to the frontend
    res.json({ items: items })
*/
}
