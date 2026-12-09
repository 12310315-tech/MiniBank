import { Link } from "react-router-dom";

import {
  Wallet,
  ArrowDownToLine,
  ArrowUpFromLine,
  Landmark
} from "lucide-react";

import "../styles/Dashboard.css";

function Dashboard({
  userName,
  balance,
  deposits,
  withdrawals,
  transactions
}) {

  const formatMoney = (amount) => {
    return amount.toLocaleString("en-US", {
      style: "currency",
      currency: "USD"
    });
  };

  return (
    <div className="dashboard-page">

      {/* Dashboard Header */}

      <div className="dashboard-header">

       <h1>Welcome back, {userName}!</h1>

        <p>Here's your account overview</p>

      </div>

      {/* Balance Cards */}

      <div className="dashboard-cards">

        {/* Account Balance */}

        <div className="dashboard-card balance-card">

          <Wallet size={32} />

          <p>Account Balance</p>

         <h2>{formatMoney(balance)}</h2>

        </div>

        {/* Total Deposits */}

        <div className="dashboard-card">

          <div className="dashboard-icon deposit-icon">
            <ArrowDownToLine size={23} />
          </div>

          <p>Total Deposits</p>

         <h2>{formatMoney(deposits)}</h2>

        </div>

        {/* Total Withdrawals */}

        <div className="dashboard-card">

          <div className="dashboard-icon withdrawal-icon">
            <ArrowUpFromLine size={23} />
          </div>

          <p>Total Withdrawals</p>

          <h2>{formatMoney(withdrawals)}</h2>

        </div>

      </div>

      {/* Dashboard Bottom */}

      <div className="dashboard-bottom">

        {/* Recent Transactions */}

        <div className="dashboard-transactions">

          <div className="dashboard-table-header">

            <h3>Recent Transactions</h3>

            <Link to="/transactions">
              View all
            </Link>

          </div>

          <div className="dashboard-table-wrapper">

            <table className="dashboard-table">

              <thead>

                <tr>
                  <th>Date</th>
                  <th>Type</th>
                  <th>Amount</th>
                  <th>Balance</th>
                </tr>

              </thead>

              <tbody>

               {transactions.slice(0, 4).map((transaction) => (

                  <tr key={transaction.id}>

                    <td>{transaction.date}</td>

                    <td className={
                      transaction.type === "Deposit"
                        ? "dashboard-positive"
                        : "dashboard-negative"
                    }>
                      {transaction.type}
                    </td>

                    <td className={
                      transaction.type === "Deposit"
                        ? "dashboard-positive"
                        : "dashboard-negative"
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

        {/* Bank Information Card */}

        <div className="dashboard-info">

          <div className="dashboard-bank-icon">
            <Landmark size={85} strokeWidth={1.5} />
          </div>

          <h3>
            Manage your money with ease and security
          </h3>

          <p>Your trusted banking partner</p>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;