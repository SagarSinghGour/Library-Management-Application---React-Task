function BookCard({ book }) {
  return (
    <div className="card">
      <img
        src={book.bookImage}
        alt={book.bookTitle}
        width="150"
      />

      <h3>{book.bookTitle}</h3>

      <p>Author: {book.authorName}</p>

      <p>{book.description}</p>

      <p>ISBN: {book.ISBN}</p>

      <p>Language: {book.language}</p>

      <p>Year: {book.publicationYear}</p>

      <p>Category: {book.category}</p>
    </div>
  );
}

export default BookCard;