import { useState, useEffect } from "react";
// import Header from "./components/Header";
// import CategoryMenu from "./components/CategoryMenu";
import BooksCards from "./components/BooksCards.jsx";
import axios from "axios";

import styles from "./App.module.css";

function App() {
  // const [count, setCount] = useState(0);

  //Api fetch of dataset
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get("https://gutendex.com/books/");

        // if (!res.ok) {
        //   throw new Error(`HTTP error! status: ${res.status}`);
        // } This blocks further steps, axios don't like this.

        setData(res.data.results);
        console.log(data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchCategories();
  }, []);

  return (
    <>
      {/* <Header /> -> NO? How bout I just make the header/menu be the layout of the landing page? Can I make the default routing be  what's below as "home"? */}
      {/* <CategoryMenu /> */}

      <div className={styles.bookGrid}>
        {data?.map((book) => (
          <BooksCards key={book.id} bookData={book}>
            {/* It'll send the data with bookData param here, but keep it empty! */}
          </BooksCards>
        ))}
      </div>
      {/* <HeaderBuild /> */}
    </>
  );
}

export default App;
