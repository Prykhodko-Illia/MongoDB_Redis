// Change the price of a book
db.books.updateOne(
  { title: "Clean Code" },
  { $set: { price: 39.99 } }
)

// Update stock availability
db.books.updateOne(
  { title: "JavaScript: The Good Parts" },
  { $set: { in_stock: true } }
)

// Increase the rating of a selected book
db.books.updateOne(
  { title: "Sapiens" },
  { $set: { rating: 4.8 } }
)