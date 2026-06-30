# Transactional-Database-Computerized-Inventory-System (TDCIS)

Transaction-driven inventory system with batch tracking and audit-ready database design, optimized for Nigeria SMEs.

## Features

- **ACID-Compliant Transactions**: Ensures data integrity for all inventory movements.
- **FIFO Batch Deduction**: Automatically deducts stock from the oldest batches first.
- **Low Stock Alerts**: Real-time dashboard notifications for items below reorder levels.
- **Transaction History**: Comprehensive audit trail with line-item details.
- **Lightweight & Portable**: Runs on standard PHP and SQLite.

## Prerequisites

- **PHP 8.1 or higher**
- **SQLite 3**
- PHP Extensions: `pdo_sqlite`

## Getting Started

1. **Clone the repository** (if you haven't already).
2. **Navigate to the project directory**.
3. **Start the PHP development server**:
   ```bash
   php -S localhost:8080 -t src/public
   ```
4. **Open your browser** and go to: [http://localhost:8080](http://localhost:8080)

## Default Credentials

- **Username**: `admin`
- **Password**: `admin123`

## Directory Structure

- `src/public/`: Web root containing all accessible pages.
- `src/includes/`: Core business logic and UI components.
- `src/config/`: Database connection settings.
- `src/sql/`: Database schema and initialization scripts.
- `tests/`: Automated verification scripts for FIFO and ACID properties.

## Testing

You can run the automated tests using the PHP CLI:
```bash
php tests/test_fifo.php
php tests/test_acid.php
```
