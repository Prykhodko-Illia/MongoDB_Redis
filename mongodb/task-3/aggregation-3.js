db.books.aggregate([
  {
    $group: {
      _id: "$category",
      average_rating: { $avg: "$rating" }
    }
  }
])