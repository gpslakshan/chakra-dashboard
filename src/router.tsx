import { createBrowserRouter } from "react-router";
import Home from "./routes/Home";
import Insights from "./routes/Insights";
import Monitor from "./routes/Monitor";
import Filter from "./routes/Filter";
import ProductSettings from "./routes/ProductSettings";
import GlobalSettings from "./routes/GlobalSettings";
import Account from "./routes/Account";
import DashboardLayout from "./layout/DashboardLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <DashboardLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "insights",
        element: <Insights />,
        children: [{ index: true, element: <Insights /> }],
      },
      {
        path: "monitor",
        element: <Monitor />,
      },
      {
        path: "filter",
        element: <Filter />,
      },
      {
        path: "product-settings",
        element: <ProductSettings />,
      },
      {
        path: "global-settings",
        element: <GlobalSettings />,
      },
      {
        path: "account",
        element: <Account />,
      },
    ],
  },
]);
