// Task 10: Node.js program with 4 methods that use Async/Await + Axios to
// retrieve all books and their details based on author, title and ISBN.
const axios = require("axios");

const baseURL = "http://localhost:5000";

// Method 1: Retrieve the full list of books available in the shop
async function getAllBooks() {
  try {
    const response = await axios.get(`${baseURL}/`);
    return response.data;
  } catch (error) {
    throw error;
  }
}

// Method 2: Retrieve book details based on ISBN
async function getBooksByISBN(isbn) {
  try {
    const response = await axios.get(`${baseURL}/isbn/${isbn}`);
    return response.data;
  } catch (error) {
    throw error;
  }
}

// Method 3: Retrieve books based on author
async function getBooksByAuthor(author) {
  try {
    const response = await axios.get(`${baseURL}/author/${author}`);
    return response.data;
  } catch (error) {
    throw error;
  }
}

// Method 4: Retrieve books based on title
async function getBooksByTitle(title) {
  try {
    const response = await axios.get(`${baseURL}/title/${title}`);
    return response.data;
  } catch (error) {
    throw error;
  }
}

module.exports = {
  getAllBooks,
  getBooksByISBN,
  getBooksByAuthor,
  getBooksByTitle,
};

// Allow running this file directly to demo all four methods
if (require.main === module) {
  (async () => {
    console.log("All books:\n", JSON.stringify(await getAllBooks(), null, 2));
    console.log("\nBook with ISBN 1:\n", JSON.stringify(await getBooksByISBN(1), null, 2));
    console.log("\nBooks by author 'Unknown':\n", JSON.stringify(await getBooksByAuthor("Unknown"), null, 2));
    console.log("\nBooks by title 'The Divine Comedy':\n", JSON.stringify(await getBooksByTitle("The Divine Comedy"), null, 2));
  })();
}
