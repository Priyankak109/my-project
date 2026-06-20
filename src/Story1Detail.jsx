import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import story1 from "./assets/story1.jpg";

function Story1Detail({ isLoggedIn }) {
  const navigate = useNavigate();
  const [isFavorite, setIsFavorite] = useState(false);

  // ✅ Define your links
  const viewLink =
    "https://telugu.pratilipi.com/story/amma-diarylo-konni-pages-ravi-mantri-by-renuka-jaladanki-eqfh53lxzveg";
  const buyLink =
    "https://www.amazon.in/Amma-Diarylo-Konni-Pageelu-Mantri/dp/8195780458";
  const pdfLink = "https://example.com/sample.pdf"; // ✅ add your real PDF link
  const moreBooksLink = "https://telugu.pratilipi.com/";
  const alternateReadPlatform = "https://openlibrary.org/subjects/telugu_short_stories";

  const isAvailableForBorrow = true;

  const bookData = {
    id: 1,
    title: "Amma diarylo Konni Pageelu",
    author: "Ravi Mantri",
    image: story1,
    description:
      "It is described as a heartwarming collection of tales that transport readers to the simpler times of rural India, capturing the essence of village life, family bonds, and timeless values. It is also characterized as a beautiful and emotionally engaging love story that explores themes of love, longing, belonging, death, and new beginnings.",
    favorite: false,
  };

  useEffect(() => {
    const borrowedBooks = JSON.parse(localStorage.getItem("borrowedBooks")) || [];
    const favBook = borrowedBooks.find((b) => b.id === bookData.id && b.favorite);
    if (favBook) setIsFavorite(true);
  }, []);

  const handleBorrow = () => {
    if (!isAvailableForBorrow) {
      alert("❌ Sorry — this book is currently unavailable to borrow.");
      return;
    }

    alert(`${bookData.title} confirmed successfully!\nYou can view it later in your Dashboard.`);

    const borrowedBooks = JSON.parse(localStorage.getItem("borrowedBooks")) || [];
    borrowedBooks.push(bookData);
    localStorage.setItem("borrowedBooks", JSON.stringify(borrowedBooks));

    if (!isLoggedIn) {
      localStorage.setItem("redirectAfterLogin", "/Trending1");
      localStorage.setItem("bookAfterLogin", JSON.stringify(bookData));
      navigate("/login");
      return;
    }
  };

  const handleFavorite = () => {
    const borrowedBooks = JSON.parse(localStorage.getItem("borrowedBooks")) || [];
    const bookIndex = borrowedBooks.findIndex((b) => b.id === bookData.id);

    if (bookIndex >= 0) {
      borrowedBooks[bookIndex].favorite = !borrowedBooks[bookIndex].favorite;
    } else {
      borrowedBooks.push({ ...bookData, favorite: true });
    }

    localStorage.setItem("borrowedBooks", JSON.stringify(borrowedBooks));
    setIsFavorite(!isFavorite);
  };

  return (
    <div
  style={{
    width: "100vw",
    minHeight: "100vh",
    padding: "40px",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    gap: "40px",
    flexWrap: "wrap",
    fontFamily: "Arial, sans-serif",

    color: "black",
    colorScheme: "light",
    margin: "0",
    boxSizing: "border-box",
  }}
>
      {/* Book Cover */}
      <img
        src={story1}
        alt="Story Book 1"
        style={{
          width: "300px",
          height: "400px",
          objectFit: "cover",
          borderRadius: "10px",
          boxShadow: "0 6px 18px rgba(0,0,0,0.12)",
        }}
      />

      {/* Book Details */}
      <div style={{ maxWidth: "600px", textAlign: "left" }}>
        <h1 style={{ marginBottom: "8px" }}>Story Book</h1>
        <p style={{ marginTop: 0 }}>
          <strong>Title:</strong> Amma diarylo Konni Pageelu
        </p>
        <p>
          <strong>Author:</strong> Ravi Mantri
        </p>
        <p style={{ lineHeight: 1.5 }}>
          <strong>Description:</strong> It is described as a heartwarming
          collection of tales that transport readers to the simpler times of
          rural India, capturing the essence of village life, family bonds, and
          timeless values. It is also characterized as a beautiful and emotionally
          engaging love story that explores themes of love, longing, belonging,
          death, and new beginnings.
        </p>

        <p>
          <strong>Availability:</strong>{" "}
          {isAvailableForBorrow ? "Available for borrowing" : "Currently unavailable"}
        </p>

        {/* Action Buttons */}
        <div
          style={{
            marginTop: "20px",
            display: "flex",
            gap: "12px",
            flexWrap: "wrap",
            alignItems: "center",
          }}
        >
          <button
            onClick={handleBorrow}
            style={{
              padding: "12px 18px",
              fontSize: "16px",
              cursor: "pointer",
              borderRadius: "6px",
              backgroundColor: "#007bff",
              color: "#fff",
              border: "none",
            }}
          >
            Confirm Borrow
          </button>

          <button
            onClick={handleFavorite}
            style={{
              padding: "12px 18px",
              fontSize: "16px",
              cursor: "pointer",
              borderRadius: "6px",
              backgroundColor: isFavorite ? "#ff4081" : "#ccc",
              color: "#fff",
              border: "none",
            }}
          >
            {isFavorite ? "♥ Favorited" : "♡ Add to Favorites"}
          </button>

          <a
            href={pdfLink}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              padding: "12px 18px",
              fontSize: "16px",
              borderRadius: "6px",
              textDecoration: "none",
              backgroundColor: "#28a745",
              color: "#fff",
            }}
          >
            View PDF
          </a>

          <a
            href={buyLink}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              padding: "12px 18px",
              fontSize: "16px",
              borderRadius: "6px",
              textDecoration: "none",
              backgroundColor: "#ff8c00",
              color: "#fff",
            }}
          >
            Buy Book
          </a>
        </div>
      </div>
    </div>
  );
}

export default Story1Detail;