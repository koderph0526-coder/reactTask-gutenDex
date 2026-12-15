import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import NotFound404 from "../pages/NotFound404";
import App from "../App";

const BookRouter = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      //Add every other path here -> Between home and the 404 page
      { path: "*", element: <NotFound404 /> },
    ],
  },
]);

export default BookRouter;
