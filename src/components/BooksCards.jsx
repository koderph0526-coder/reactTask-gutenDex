//Need a miniature version of the books detail page that display title, image, author and category
//NOTE: Possible that I can just implement this into

import styles from "../App.module.css";
export default function BooksCards({ bookData }) {
  // Logic to fetch needed data? Or should that be put directly into the card? useEffect with [] to avoid the card being rerendered every time?
  return (
    <>
      <div className={styles.bookCard}>
        <h2>{bookData.title}</h2>
        <h3 className={styles.authorText}>
          {bookData.authors?.[0]?.name ?? "No listed author"}
        </h3>
        <img src={bookData.formats["image/jpeg"]} alt="Book cover Image" />{" "}
        {/* !NS -> we're using the [" "] format here because the dataset we're fetching from uses / in their setup. */}
        <p className={styles.bookSummary}>{bookData.summaries[0]}</p>
      </div>
    </>
  );
}
