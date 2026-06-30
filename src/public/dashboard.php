<?php
require_once __DIR__ . '/../includes/header.php';

// Get counts
$item_count = $pdo->query("SELECT COUNT(*) FROM items WHERE status = 'active'")->fetchColumn();
$category_count = $pdo->query("SELECT COUNT(*) FROM categories")->fetchColumn();
$supplier_count = $pdo->query("SELECT COUNT(*) FROM suppliers WHERE status = 'active'")->fetchColumn();
$transaction_count = $pdo->query("SELECT COUNT(*) FROM transactions")->fetchColumn();

// Get low stock alerts
$alerts = GetLowStockAlerts($pdo);

// Get recent transactions
$recent_stmt = $pdo->query("SELECT t.*, u.username FROM transactions t JOIN users u ON t.user_id = u.user_id ORDER BY transaction_date DESC LIMIT 5");
$recent_transactions = $recent_stmt->fetchAll();
?>

<h2>Dashboard</h2>
<hr>

<div class="row mb-4">
    <div class="col-md-3">
        <div class="card bg-info text-white text-center p-3">
            <h3><?= $item_count ?></h3>
            <p>Total Items</p>
        </div>
    </div>
    <div class="col-md-3">
        <div class="card bg-success text-white text-center p-3">
            <h3><?= $category_count ?></h3>
            <p>Categories</p>
        </div>
    </div>
    <div class="col-md-3">
        <div class="card bg-warning text-dark text-center p-3">
            <h3><?= $supplier_count ?></h3>
            <p>Suppliers</p>
        </div>
    </div>
    <div class="col-md-3">
        <div class="card bg-secondary text-white text-center p-3">
            <h3><?= $transaction_count ?></h3>
            <p>Transactions</p>
        </div>
    </div>
</div>

<div class="row">
    <div class="col-md-6">
        <div class="card border-danger mb-4">
            <div class="card-header bg-danger text-white">Low Stock Alerts</div>
            <div class="card-body">
                <?php if (empty($alerts)): ?>
                    <p class="text-muted">No low stock alerts.</p>
                <?php else: ?>
                    <table class="table table-sm">
                        <thead>
                            <tr>
                                <th>Item Code</th>
                                <th>Item Name</th>
                                <th>Stock</th>
                                <th>Reorder</th>
                            </tr>
                        </thead>
                        <tbody>
                            <?php foreach ($alerts as $alert): ?>
                            <tr>
                                <td><?= htmlspecialchars($alert['item_code']) ?></td>
                                <td><?= htmlspecialchars($alert['item_name']) ?></td>
                                <td class="text-danger"><strong><?= $alert['current_stock'] ?></strong></td>
                                <td><?= $alert['reorder_level'] ?></td>
                            </tr>
                            <?php endforeach; ?>
                        </tbody>
                    </table>
                <?php endif; ?>
            </div>
        </div>
    </div>
    <div class="col-md-6">
        <div class="card mb-4">
            <div class="card-header bg-dark text-white">Recent Transactions</div>
            <div class="card-body">
                <table class="table table-sm">
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Type</th>
                            <th>User</th>
                        </tr>
                    </thead>
                    <tbody>
                        <?php foreach ($recent_transactions as $t): ?>
                        <tr>
                            <td><?= $t['transaction_date'] ?></td>
                            <td>
                                <span class="badge <?= $t['transaction_type'] == 'STOCK_IN' ? 'bg-success' : 'bg-primary' ?>">
                                    <?= $t['transaction_type'] ?>
                                </span>
                            </td>
                            <td><?= htmlspecialchars($t['username']) ?></td>
                        </tr>
                        <?php endforeach; ?>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</div>

<?php require_once __DIR__ . '/../includes/footer.php'; ?>
