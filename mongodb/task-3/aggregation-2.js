db.books.aggregate([
  {
    $group: {
      _id: "$category",
      total_books: { $sum: 1 }
    }
  }
])