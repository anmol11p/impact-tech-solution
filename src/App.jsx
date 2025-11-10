import { createHashRouter, RouterProvider } from "react-router-dom";
import AppLayout from "./Applayout/AppLayout";
import ErrorPage from "./components/ErrorPage";
import Home from "./components/Home";
import Services from "./components/Services";
import About from "./components/About";
import Solution from "./components/Solution";

function App() {
  const Router = createHashRouter([
    {
      path: "/",
      element: <AppLayout />,
      errorElement: <ErrorPage />,
      children: [
        {
          path: "/",
          element: <Home />,
        },
        {
          path: "solutions",
          element: <Solution />,
        },
        {
          path: "services",
          element: <Services />,
        },
        {
          path: "about",
          element: <About />,
        },
      ],
    },
  ]);
  return <RouterProvider router={Router} />;
}

export default App;
