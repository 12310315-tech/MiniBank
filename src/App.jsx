import { useState, useEffect } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet
} from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import Transfer from "./pages/Transfer";
import Profile from "./pages/Profile";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import {
  getStorage,
  setStorage,
  removeStorage,
  hashPassword
} from "./utils/storage";

import "./App.css";

/* Main Layout */

function MainLayout({ user, logout }) {
  return (
    <div className="bank-layout">

      <Sidebar logout={logout} />

      <main className="bank-content">

        <Navbar
          userName={user.name}
          logout={logout}
        />

        <Outlet />

      </main>

    </div>
  );
}

/* Initial Account Data */

const initialBank = {
  balance: 4250,
  deposits: 6000,
  withdrawals: 1750,

  transactions: [
    {
      id: 1,
      date: "Apr 26, 2025",
      type: "Deposit",
      amount: 1000,
      balance: 4250
    },
    {
      id: 2,
      date: "Apr 24, 2025",
      type: "Withdrawal",
      amount: 500,
      balance: 3250
    },
    {
      id: 3,
      date: "Apr 22, 2025",
      type: "Deposit",
      amount: 2000,
      balance: 3750
    },
    {
      id: 4,
      date: "Apr 20, 2025",
      type: "Withdrawal",
      amount: 300,
      balance: 1750
    },
    {
      id: 5,
      date: "Apr 18, 2025",
      type: "Withdrawal",
      amount: 950,
      balance: 2050
    },
    {
      id: 6,
      date: "Apr 15, 2025",
      type: "Deposit",
      amount: 3000,
      balance: 3000
    }
  ]
};

/* App */

function App() {

  const [account, setAccount] = useState(() =>
    getStorage("minibank-account", null)
  );

  const [isLoggedIn, setIsLoggedIn] = useState(() => {

    const savedAccount = getStorage(
      "minibank-account",
      null
    );

    return Boolean(
      savedAccount &&
      (
        getStorage("minibank-login", false) ||
        sessionStorage.getItem("minibank-login") === "true"
      )
    );
  });

  const [bank, setBank] = useState(() =>
    getStorage("minibank-bank", initialBank)
  );

  /* Save Account */

  useEffect(() => {

    if (account) {
      setStorage("minibank-account", account);
    }

  }, [account]);

  /* Save Bank Data */

  useEffect(() => {

    setStorage("minibank-bank", bank);

  }, [bank]);

  /* Register */

  const register = async (name, email, password) => {

    if (account) {
      return "A demo account already exists. Please login.";
    }

    if (!name.trim()) {
      return "Please enter your name.";
    }

    if (password.length < 6) {
      return "Password must have at least 6 characters.";
    }

    const salt = crypto.randomUUID();

    const passwordHash = await hashPassword(
      password,
      salt
    );

    const newAccount = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      passwordHash,
      salt,
      phone: "",
      accountNumber: "1234567890"
    };

    setAccount(newAccount);

    setBank(initialBank);

    setIsLoggedIn(false);

    removeStorage("minibank-login");

    sessionStorage.removeItem("minibank-login");

    return "";
  };

  /* Login */

  const login = async (email, password, remember) => {

    if (!account) {
      return "Please create an account first.";
    }

    const passwordHash = await hashPassword(
      password,
      account.salt
    );

    if (
      account.email.toLowerCase() !==
        email.trim().toLowerCase() ||
      account.passwordHash !== passwordHash
    ) {
      return "Invalid email or password.";
    }

    setIsLoggedIn(true);

    if (remember) {

      setStorage("minibank-login", true);

      sessionStorage.removeItem("minibank-login");

    } else {

      removeStorage("minibank-login");

      sessionStorage.setItem(
        "minibank-login",
        "true"
      );

    }

    return "";
  };

  /* Logout */

  const logout = () => {

    setIsLoggedIn(false);

    removeStorage("minibank-login");

    sessionStorage.removeItem("minibank-login");
  };

  /* Profile Information */

  const user = {
    name: account?.name || "",
    email: account?.email || "",
    phone: account?.phone || "",
    accountNumber: account?.accountNumber || ""
  };

  const setUser = (updatedUser) => {

    setAccount((prev) => ({
      ...prev,
      name: updatedUser.name,
      email: updatedUser.email.trim().toLowerCase(),
      phone: updatedUser.phone
    }));

  };

  /* Add Transaction */

  const addTransaction = (
    type,
    value,
    recipient = "",
    description = ""
  ) => {

    const amount =
      Math.round(Number(value) * 100) / 100;

    if (!Number.isFinite(amount) || amount <= 0) {
      return "Please enter a valid amount.";
    }

    if (
      !["Deposit", "Withdrawal", "Transfer"].includes(type)
    ) {
      return "Invalid transaction type.";
    }

    if (
      type !== "Deposit" &&
      amount > bank.balance
    ) {
      return "Insufficient balance.";
    }

    if (
      type === "Transfer" &&
      recipient === user.accountNumber
    ) {
      return "You cannot transfer to your own account.";
    }

    const newBalance = Math.round(
      (
        type === "Deposit"
          ? bank.balance + amount
          : bank.balance - amount
      ) * 100
    ) / 100;

    const newTransaction = {

      id: crypto.randomUUID(),

      date: new Date().toLocaleDateString(
        "en-US",
        {
          month: "short",
          day: "numeric",
          year: "numeric"
        }
      ),

      type,
      amount,
      balance: newBalance,
      recipient,
      description

    };

    setBank((prev) => ({

      balance: newBalance,

      deposits:
        type === "Deposit"
          ? Math.round(
              (prev.deposits + amount) * 100
            ) / 100
          : prev.deposits,

      withdrawals:
        type !== "Deposit"
          ? Math.round(
              (prev.withdrawals + amount) * 100
            ) / 100
          : prev.withdrawals,

      transactions: [
        newTransaction,
        ...prev.transactions
      ]

    }));

    return "";
  };

  /* Routes */

  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={
            <Navigate
              to={isLoggedIn ? "/dashboard" : "/login"}
              replace
            />
          }
        />

        <Route
          path="/login"
          element={
            isLoggedIn
              ? <Navigate to="/dashboard" replace />
              : <Login login={login} />
          }
        />

        <Route
          path="/register"
          element={
            isLoggedIn
              ? <Navigate to="/dashboard" replace />
              : <Register register={register} />
          }
        />

        {/* Protected Pages */}

        <Route
          element={
            <ProtectedRoute
              isLoggedIn={isLoggedIn}
            />
          }
        >

          <Route
            element={
              <MainLayout
                user={user}
                logout={logout}
              />
            }
          >

            <Route
              path="/dashboard"
              element={
                <Dashboard
                  userName={user.name}
                  balance={bank.balance}
                  deposits={bank.deposits}
                  withdrawals={bank.withdrawals}
                  transactions={bank.transactions}
                />
              }
            />

            <Route
              path="/transactions"
              element={
                <Transactions
                  balance={bank.balance}
                  transactions={bank.transactions}
                  addTransaction={addTransaction}
                />
              }
            />

            <Route
              path="/transfer"
              element={
                <Transfer
                  balance={bank.balance}
                  addTransaction={addTransaction}
                />
              }
            />

            <Route
              path="/profile"
              element={
                <Profile
                  user={user}
                  setUser={setUser}
                />
              }
            />

          </Route>

        </Route>

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;