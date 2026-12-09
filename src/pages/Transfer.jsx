import { useState } from "react";

import {
  Send,
  Wallet,
  ShieldCheck,
  CheckCircle,
  AlertCircle
} from "lucide-react";

import "../styles/Transfer.css";

function Transfer({ balance, addTransaction }) {

  const [account, setAccount] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const formatMoney = (value) => {
    return value.toLocaleString("en-US", {
      style: "currency",
      currency: "USD"
    });
  };

  /* Handle Transfer */

  const handleTransfer = (e) => {

    e.preventDefault();

    setError("");
    setSuccess("");

    if (!/^\d{8,16}$/.test(account.trim())) {
      setError("Please enter a valid account number.");
      return;
    }

    const message = addTransaction(
      "Transfer",
      amount,
      account.trim(),
      description
    );

    if (message) {
      setError(message);
      return;
    }

    setSuccess("Transfer completed successfully!");

    setAccount("");
    setAmount("");
    setDescription("");
  };

  return (
    <div className="transfer-page">

      {/* Page Header */}

      <div className="transfer-header">

        <h1>Transfer Money</h1>

        <p>Send money securely to another account</p>

      </div>

      <div className="transfer-container">

        {/* Transfer Form */}

        <form
          className="transfer-form"
          onSubmit={handleTransfer}
        >

          <div className="transfer-form-title">

            <Send size={24} />

            <h3>New Transfer</h3>

          </div>

          {/* Account Number */}

          <div className="transfer-input-group">

            <label htmlFor="recipient-account">
              Recipient Account Number
            </label>

            <input
              id="recipient-account"
              type="text"
              inputMode="numeric"
              placeholder="Enter account number"
              value={account}
              onChange={(e) => setAccount(e.target.value)}
              maxLength={16}
              required
            />

          </div>

          {/* Amount */}

          <div className="transfer-input-group">

            <label htmlFor="transfer-amount">
              Amount ($)
            </label>

            <input
              id="transfer-amount"
              type="number"
              placeholder="0.00"
              min="0.01"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />

          </div>

          {/* Description */}

          <div className="transfer-input-group">

            <label htmlFor="transfer-description">
              Description (Optional)
            </label>

            <textarea
              id="transfer-description"
              placeholder="Enter a description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
            />

          </div>

          {/* Error Message */}

          {error && (

            <div className="transfer-error">

              <AlertCircle size={19} />

              <span>{error}</span>

            </div>

          )}

          {/* Success Message */}

          {success && (

            <div className="transfer-success">

              <CheckCircle size={19} />

              <span>{success}</span>

            </div>

          )}

          {/* Transfer Button */}

          <button
            type="submit"
            className="transfer-button"
          >

            <Send size={19} />

            Transfer Money

          </button>

        </form>

        {/* Right Side */}

        <div className="transfer-side">

          {/* Available Balance */}

          <div className="transfer-balance-card">

            <Wallet size={35} />

            <p>Available Balance</p>

            <h2>{formatMoney(balance)}</h2>

          </div>

          {/* Security Card */}

          <div className="transfer-security-card">

            <div className="transfer-security-icon">

              <ShieldCheck size={30} />

            </div>

            <h3>Secure Transfer</h3>

            <p>
              Please verify the recipient's account
              number before transferring money.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Transfer;