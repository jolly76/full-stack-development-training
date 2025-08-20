import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import HomePage from "./HomePage";

import CreateAccount from "./CreateAccount";
import LoginPage from "./LoginPage";
import BankDetails from "./BankDetails";
import TransferPage from "./TransferPage";
import TransactionPage from "./TransactionPage";
import LogoutPage from "./LogoutPage";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <Router>
      <Header isLoggedIn={isLoggedIn} />
      <Routes>
        <Route path="/" element={<HomePage />}/>
        
        <Route path="/create-account" element={<CreateAccount setIsLoggedIn={setIsLoggedIn} />} />
        <Route path="/login-account" element={<LoginPage setIsLoggedIn={setIsLoggedIn} />} />
        <Route path="/bank-detail" element={<BankDetails />} />
        <Route path="/transfer" element={<TransferPage />} />
        <Route path="/transaction" element={<TransactionPage />} />
        <Route path="/logout" element={<LogoutPage setIsLoggedIn={setIsLoggedIn} />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
