/**
 * File: Layout.jsx
 * Student Name: Anas Ahmad
 * Student ID: 301443005
 * Date: 9/23/2025
 * Layout component - COMP229 Assignment
 */

import { Outlet } from "react-router-dom";
import Header from "./components/Header.jsx";
import Navigation from "./components/Navigation.jsx";
import Footer from "./components/Footer.jsx";
//import "./styles/App.css";

export default function Layout() {
  return (
    <div className="App">
      <Header />
      <Navigation />
      <main className="main-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}