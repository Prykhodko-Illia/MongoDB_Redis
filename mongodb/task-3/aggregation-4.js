db.books.aggregate([
  {
    $sort: { price: -1 }
  },
  {
    $limit: 5
  },
  {
    $project: {
      title: 1,
      author: 1,
      category: 1,
      price: 1
    }
  }
])