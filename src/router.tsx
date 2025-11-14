import { createBrowserRouter } from "react-router";
import Root from "./routes/root";
import Home from "./routes/Home";
import About from "./routes/about";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "about",
        element: <About />,
      },
    ],
  },
]);
