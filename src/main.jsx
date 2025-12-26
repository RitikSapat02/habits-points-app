import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./index.css";
import { AppProvider } from "./context/AppContext";

import Layout from "./pages/Layout";
import Dashboard from "./pages/Dashboard";
import Habits from "./pages/Habits";
import Rewards from "./pages/Rewards";
import Stats from "./pages/Stats";


createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/habits" element={<Habits />} />
            <Route path="/rewards" element={<Rewards />} />
            <Route path="/stats" element={<Stats />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  </StrictMode>
);
