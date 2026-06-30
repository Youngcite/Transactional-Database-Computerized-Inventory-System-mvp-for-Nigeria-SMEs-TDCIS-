<?php
require_once __DIR__ . '/../includes/header.php';

$transactions = $pdo->query("SELECT t.*, u.username FROM transactions t JOIN users u ON t.user_id = u.user_id ORDER BY transaction_date DESC")->fetchAll();
?>

<h2>Transaction History</h2>
<hr>

<table class="table table-bordered table-striped">
    <thead>
        <tr>
            <th>ID</th>
            <th>Date</th>
            <th>Type</th>
            <th>User</th>
            <th>Reference/Notes</th>
            <th>Details</th>
        </tr>
    </thead>
    <tbody>
        <?php foreach ($transactions as $t): ?>
        <tr>
            <td><?= $t['transaction_id'] ?></td>
            <td><?= $t['transaction_date'] ?></td>
            <td>
                <span class="badge <?= $t['transaction_type'] == 'STOCK_IN' ? 'bg-success' : 'bg-primary' ?>">
                    <?= $t['transaction_type'] ?>
                </span>
            </td>
            <td><?= htmlspecialchars($t['username']) ?></td>
            <td>
                <?= htmlspecialchars($t['reference_no'] ?: '') ?>
                <?= htmlspecialchars($t['notes'] ?: '') ?>
            </td>
            <td>
                <button class="btn btn-sm btn-info" data-bs-toggle="collapse" data-bs-target="#details-<?= $t['transaction_id'] ?>">View Lines</button>
            </td>
        </tr>
        <tr class="collapse" id="details-<?= $t['transaction_id'] ?>">
            <td colspan="6">
                <div class="p-3 bg-light">
                    <h6>Transaction Lines</h6>
                    <table class="table table-sm table-hover">
                        <thead>
                            <tr>
                                <th>Item</th>
                                <th>Batch ID</th>
                                <th>Quantity</th>
                                <th>Unit Price</th>
                                <th>Subtotal</th>
                            </tr>
                        </thead>
                        <tbody>
                            <?php
                            $lines_stmt = $pdo->prepare("SELECT tl.*, i.item_name FROM transaction_lines tl JOIN items i ON tl.item_id = i.item_id WHERE tl.transaction_id = ?");
                            $lines_stmt->execute([$t['transaction_id']]);
                            $lines = $lines_stmt->fetchAll();
                            foreach ($lines as $l):
                            ?>
                            <tr>
                                <td><?= htmlspecialchars($l['item_name']) ?></td>
                                <td><?= $l['batch_id'] ?></td>
                                <td><?= $l['quantity'] ?></td>
                                <td><?= number_format($l['unit_price'], 2) ?></td>
                                <td><?= number_format($l['quantity'] * $l['unit_price'], 2) ?></td>
                            </tr>
                            <?php endforeach; ?>
                        </tbody>
                    </table>
                </div>
            </td>
        </tr>
        <?php endforeach; ?>
    </tbody>
</table>

<?php require_once __DIR__ . '/../includes/footer.php'; ?>
