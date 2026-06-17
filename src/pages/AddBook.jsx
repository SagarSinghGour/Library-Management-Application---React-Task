import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../component/Navbar";

function AddBook() {
  const navigate = useNavigate();

  const [book, setBook] = useState({
    bookTitle: "",
    authorName: "",
    description: "",
    bookImage: "",
    ISBN: "",
    language: "",
    publicationYear: "",
    category: "",
  });

  const handleChange = (e) => {
    setBook({
      ...book,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    if (!token) {
      alert("No token found. Please login first.");
      navigate("/login");
      return;
    }

    try {
      const response = await axios.post(
        "http://45.194.3.137:6123/bookstore/add",
        book,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      console.log("Success:", response.data);

      alert("Book Added Successfully");
      navigate("/dashboard");
    } catch (error) {
      console.error("Add Book Error:", error);

      alert(
        error.response?.data?.message ||
          error.response?.data ||
          "Failed To Add Book"
      );
    }
  };

  return (
    <>
      <Navbar />

      <div style={{ padding: "20px" }}>
        <h2>Add New Book</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="bookTitle"
            placeholder="Book Title"
            value={book.bookTitle}
            onChange={handleChange}
            required
          />

          <br />
          <br />

          <input
            type="text"
            name="authorName"
            placeholder="Author Name"
            value={book.authorName}
            onChange={handleChange}
            required
          />

          <br />
          <br />

          <textarea
            name="description"
            placeholder="Description"
            value={book.description}
            onChange={handleChange}
            rows="4"
            required
          />

          <br />
          <br />

          <input
            type="text"
            name="bookImage"
            placeholder="Book Image URL"
            value={book.bookImage}
            onChange={handleChange}
          />

          <br />
          <br />

          <input
            type="text"
            name="ISBN"
            placeholder="ISBN"
            value={book.ISBN}
            onChange={handleChange}
          />

          <br />
          <br />

          <input
            type="text"
            name="language"
            placeholder="Language"
            value={book.language}
            onChange={handleChange}
          />

          <br />
          <br />

          <input
            type="number"
            name="publicationYear"
            placeholder="Publication Year"
            value={book.publicationYear}
            onChange={handleChange}
          />

          <br />
          <br />

          <input
            type="text"
            name="category"
            placeholder="Category"
            value={book.category}
            onChange={handleChange}
          />

          <br />
          <br />

          <button type="submit">
            Add Book
          </button>
        </form>
      </div>
    </>
  );
}

export default AddBook;