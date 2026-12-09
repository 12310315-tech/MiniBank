import { useState } from "react";

import {
  ArrowDownToLine,
  ArrowUpFromLine,
  X
} from "lucide-react";

import "../styles/Transactions.css";

function Transactions({
  balance,
  transactions,
  addTransaction
}) {

  const [type, setType] = useState("");
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");

  const formatMoney = (value) => {
    return value.toLocaleString("en-US", {
      style: "currency",
      currency: "USD"
    });
  };

  // Open Modal

  const openModal = (transactionType) => {
    setType(transactionType);
    setAmount("");
    setError("");
  };

  // Close Modal

  const closeModal = () => {
    setType("");
    setAmount("");
    setError("");
  };

  // Submit Transaction

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = addTransaction(type, amount);

    if (message) {
      setError(message);
      return;
    }

    closeModal();
  };

  return (
    <div className="transactions-page">

      {/* Page Header */}

      <div className="transactions-header">

        <h1>Transactions</h1>

        <p>View and manage your transaction history</p>

      </div>

      {/* Transaction Actions */}

      <div className="transactions-actions">

        <div className="transactions-balance">

          <p>Current Balance</p>

          <h2>{formatMoney(balance)}</h2>

        </div>

        <div className="transactions-buttons">

          <button
            className="transactions-deposit-btn"
            onClick={() => openModal("Deposit")}
          >
            <ArrowDownToLine size={21} />
            Deposit
          </button>

          <button
            className="transactions-withdraw-btn"
            onClick={() => openModal("Withdrawal")}
          >
            <ArrowUpFromLine size={21} />
            Withdraw
          </button>

        </div>

      </div>

      {/* Transaction History */}

      <div className="transactions-history">

        <h3>Transaction History</h3>

        <div className="transactions-table-wrapper">

          <table className="transactions-table">

            <thead>

              <tr>
                <th>Date</th>
                <th>Type</th>
                <th>Amount</th>
                <th>Balance</th>
              </tr>

            </thead>

            <tbody>

              {transactions.map((transaction) => (

                <tr key={transaction.id}>

                  <td>{transaction.date}</td>

                  <td className={
                    transaction.type === "Deposit"
                      ? "transactions-positive"
                      : "transactions-negative"
                  }>
                    {transaction.type}
                  </td>

                  <td className={
                    transaction.type === "Deposit"
                      ? "transactions-positive"
                      : "transactions-negative"
                  }>

                    {transaction.type === "Deposit"
                      ? "+"
                      : "-"}

                    {formatMoney(transaction.amount)}

                  </td>

                  <td>
                    {formatMoney(transaction.balance)}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

      {/* Deposit & Withdraw Modal */}

      {type && (

        <div
          className="transactions-overlay"
          onClick={closeModal}
        >

          <form
            className="transactions-modal"
            onSubmit={handleSubmit}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="transaction-modal-title"
          >

            <div className="transactions-modal-header">

              <h2 id="transaction-modal-title">
                {type === "Deposit"
                  ? "Deposit Money"
                  : "Withdraw Money"}
              </h2>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Close"
              >
                <X size={23} />
              </button>

            </div>

            <div className={
              type === "Deposit"
                ? "transactions-modal-icon deposit"
                : "transactions-modal-icon withdraw"
            }>

              {type === "Deposit"
                ? <ArrowDownToLine size={30} />
                : <ArrowUpFromLine size={30} />}

            </div>

            <label htmlFor="transaction-amount">
              Amount ($)
            </label>

            <input
              id="transaction-amount"
              type="number"
              placeholder="Enter amount"
              min="0.01"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
              autoFocus
            />

            {error && (
              <p className="transactions-error">
                {error}
              </p>
            )}

            <button
              type="submit"
              className={
                type === "Deposit"
                  ? "transactions-confirm deposit"
                  : "transactions-confirm withdraw"
              }
            >

              Confirm {type === "Deposit"
                ? "Deposit"
                : "Withdrawal"}

            </button>

            <button
              type="button"
              className="transactions-cancel"
              onClick={closeModal}
            >
              Cancel
            </button>

          </form>

        </div>

      )}

    </div>
  );
}

export default Transactions;