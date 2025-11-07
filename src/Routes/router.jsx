import { createBrowserRouter } from "react-router";
import MainLayOut from "../LayOuts/MainLayOut";
import HomePage from "../Pages/HomePage";
import AddPets from "../Pages/AddPets";
import Services from "../Pages/Services";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayOut></MainLayOut>,
    children: [
      {
        index: true,
        element: <HomePage></HomePage>,
      },
      {
        path: "/add-pets",
        element: <AddPets></AddPets>,
      },
      {
        path: "/services",
        element: <Services></Services>,
      },
    ],
  },
]);

export default router;
