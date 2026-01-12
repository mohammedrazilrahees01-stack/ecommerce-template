import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import App from "./App";
import "./index.css";

import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import { OrdersProvider } from "./context/OrdersContext";
import { WishlistProvider } from "./context/WishlistContext";
import { RecentProvider } from "./context/RecentContext";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <OrdersProvider>
            <WishlistProvider>
              <RecentProvider>
                <App />
                {/* UX feedback layer */}
                <Toaster
                  position="top-right"
                  toastOptions={{
                    duration: 2500,
                    style: {
                      background: "#111",
                      color: "#fff",
                    },
                  }}
                />
              </RecentProvider>
            </WishlistProvider>
          </OrdersProvider>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
