<?php
// src/includes/header.php
session_start();
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/functions.php';

$current_page = basename($_SERVER['PHP_SELF']);
$public_pages = ['index.php'];

if (!isset($_SESSION['user_id']) && !in_array($current_page, $public_pages)) {
    header("Location: index.php");
    exit;
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>TDCIS - Inventory System</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <style>
        .sidebar { min-height: 100vh; background: #343a40; color: white; }
        .sidebar a { color: #ccc; text-decoration: none; display: block; padding: 10px 20px; }
        .sidebar a:hover, .sidebar a.active { background: #495057; color: white; }
        .content { padding: 20px; }
    </style>
</head>
<body>
    <div class="container-fluid">
        <div class="row">
            <?php if (isset($_SESSION['user_id'])): ?>
            <nav class="col-md-2 d-none d-md-block sidebar">
                <div class="pt-3 px-3">
                    <h4>TDCIS</h4>
                    <p class="small text-muted">User: <?= htmlspecialchars($_SESSION['username']) ?> (<?= htmlspecialchars($_SESSION['role']) ?>)</p>
                </div>
                <hr>
                <a href="dashboard.php" class="<?= $current_page == 'dashboard.php' ? 'active' : '' ?>">Dashboard</a>
                <a href="categories.php" class="<?= $current_page == 'categories.php' ? 'active' : '' ?>">Categories</a>
                <a href="items.php" class="<?= $current_page == 'items.php' ? 'active' : '' ?>">Items</a>
                <a href="suppliers.php" class="<?= $current_page == 'suppliers.php' ? 'active' : '' ?>">Suppliers</a>
                <a href="stock_in.php" class="<?= $current_page == 'stock_in.php' ? 'active' : '' ?>">Stock In</a>
                <a href="stock_out.php" class="<?= $current_page == 'stock_out.php' ? 'active' : '' ?>">Stock Out</a>
                <a href="transactions.php" class="<?= $current_page == 'transactions.php' ? 'active' : '' ?>">Transactions</a>
                <hr>
                <a href="logout.php">Logout</a>
            </nav>
            <main class="col-md-10 content">
            <?php else: ?>
            <main class="col-12 content">
            <?php endif; ?>
