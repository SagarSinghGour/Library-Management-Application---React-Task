import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../component/Navbar";

function Dashboard() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://45.194.3.137:6123/bookstore/",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("Books Response:", res.data);

      if (Array.isArray(res.data)) {
        setBooks(res.data);
      } else if (res.data.books) {
        setBooks(res.data.books);
      } else {
        setBooks([]);
      }
    } catch (error) {
      console.error("Error Fetching Books:", error);
      alert(
        error.response?.data?.message ||
          "Failed to load books"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div style={{ padding: "20px" }}>
        <h2>Library Books ({books.length})</h2>

        {loading && <h3>Loading...</h3>}

        {!loading && books.length === 0 && (
          <h3>No Books Found</h3>
        )}

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "20px",
            marginTop: "20px",
          }}
        >
          {books.map((book, index) => (
            <div
              key={book._id || book.id || index}
              style={{
                border: "1px solid #ddd",
                borderRadius: "10px",
                padding: "15px",
                boxShadow:
                  "0 2px 5px rgba(0,0,0,0.1)",
              }}
            >
              <img
                src={
                  book.bookImage ||
                  "https://via.placeholder.com/300x200?text=Book"
                }
                alt={book.bookTitle}
                width="100%"
                height="200"
                style={{
                  objectFit: "cover",
                  borderRadius: "8px",
                }}
                onError={(e) => {
                  e.target.src =
                    "https://via.placeholder.com/300x200?text=Book";
                }}
              />

              <h3>{book.bookTitle}</h3>

              <p>
                <strong>Author:</strong>{" "}
                {book.authorName}
              </p>

              <p>
                <strong>Description:</strong>{" "}
                {book.description}
              </p>

              <p>
                <strong>ISBN:</strong>{" "}
                {book.ISBN}
              </p>

              <p>
                <strong>Language:</strong>{" "}
                {book.language}
              </p>

              <p>
                <strong>Year:</strong>{" "}
                {book.publicationYear}
              </p>

              <p>
                <strong>Category:</strong>{" "}
                {book.category}
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Dashboard;