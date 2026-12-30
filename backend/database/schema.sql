CREATE DATABASE IF NOT EXISTS minibank;

USE minibank;

SHOW DATABASES;

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    phone VARCHAR(30),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

SHOW TABLES;

CREATE TABLE IF NOT EXISTS accounts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL UNIQUE,
    account_number VARCHAR(16) NOT NULL UNIQUE,
    balance DECIMAL(15,2) NOT NULL DEFAULT 0.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT chk_balance
        CHECK (balance >= 0),

    FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE RESTRICT
);

SHOW TABLES;

CREATE TABLE IF NOT EXISTS transactions (
    id INT AUTO_INCREMENT PRIMARY KEY,

    account_id INT NOT NULL,

    recipient_account_id INT DEFAULT NULL,

    type ENUM(
        'Deposit',
        'Withdrawal',
        'Transfer',
        'Transfer Received'
    ) NOT NULL,

    amount DECIMAL(15,2) NOT NULL,

    balance_after DECIMAL(15,2) NOT NULL,

    description VARCHAR(255),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT chk_amount
        CHECK (amount > 0),

    CONSTRAINT chk_balance_after
        CHECK (balance_after >= 0),

    FOREIGN KEY (account_id)
        REFERENCES accounts(id)
        ON DELETE RESTRICT,

    FOREIGN KEY (recipient_account_id)
        REFERENCES accounts(id)
        ON DELETE RESTRICT
);

SHOW TABLES;

USE minibank;

SHOW TABLES;