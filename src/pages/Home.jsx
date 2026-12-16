import { useState, useEffect } from "react";
import styles from "./home.module.css";
export default function Home() {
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
      <div className={styles.bookGrid}>
        {data?.map((book) => (
          <BooksCards key={book.id} bookData={book}>
            {/* It'll send the data with bookData param here, but keep it empty! */}
          </BooksCards>
        ))}
      </div>
    </>
  );
}
