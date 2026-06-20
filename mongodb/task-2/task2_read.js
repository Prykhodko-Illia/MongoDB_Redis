// Find all books in the "Programming" category
db.books.find({ category: "Programming" })

// Find books published after 2015
db.books.find({ published_year: { $gt: 2015 } })

// Find books priced above $40
db.books.find({ price: { $gt: 40 } })

// Find books currently in stock
db.books.find({ in_stock: true })

// Find books written by a specific author (e.g., Robert C. Martin)
db.books.find({ author: "Robert C. Martin" })

// Find books with a rating greater than 4.5
db.books.find({ rating: { $gt: 4.5 } })