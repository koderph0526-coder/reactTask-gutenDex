import styles from "./App.module.css";
import { Outlet } from "react-router-dom";
import Header from "./components/Header";

//The file that keep track of the layout of the page
function App() {
  return (
    <>
      <Header />
      <Outlet />
    </>
  );
}

export default App;
