import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import CategoryOutput from "../pages/CategoryOutput";
import FavTab from "../pages/FavTab";
import NotFound404 from "../pages/NotFound404";
import App from "../App";

const BookRouter = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      //The line below is not correct, it's simply to remind myself to add the category and that it will likely need different endpoints, for each category, written as /category/[genre]?
      { path: "/categorymatch", element: <CategoryOutput /> },
      //   {path: "/chosen-category", element: <CategoryOutput /> } Might be an alternative, the path name could be "category-result"
      { path: "/favorites", element: <FavTab /> },
      //Add every other path here -> Between home and the 404 page
      { path: "*", element: <NotFound404 /> },
    ],
  },
]);

export default BookRouter;
