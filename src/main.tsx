import ReactDOM from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { router } from "./routes/routes";
import { Provider } from "react-redux";
import { store } from "./redux/store";
import { Toaster } from "react-hot-toast";
import SmoothScroll from "./components/SmoothScroll";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <SmoothScroll>
    <Provider store={store}>
      <HelmetProvider>
        <RouterProvider router={router} />
        <Toaster position="bottom-center" />
      </HelmetProvider>
    </Provider>
  </SmoothScroll>,
);
