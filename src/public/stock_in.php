<?php
require_once __DIR__ . '/../includes/header.php';

$message = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = [
        'item_id' => $_POST['item_id'],
        'supplier_id' => $_POST['supplier_id'],
        'quantity' => $_POST['quantity'],
        'unit_cost' => $_POST['unit_cost'],
        'received_date' => $_POST['received_date'],
        'batch_ref' => $_POST['batch_ref'],
        'user_id' => $_SESSION['user_id']
    ];

    $result = ProcessStockIn($pdo, $data);
    if ($result['success']) {
        $message = '<div class="alert alert-success">Stock-In processed successfully.</div>';
    } else {
        $message = '<div class="alert alert-danger">Error: ' . $result['message'] . '</div>';
    }
}

$items = $pdo->query("SELECT * FROM items WHERE status = 'active' ORDER BY item_name ASC")->fetchAll();
$suppliers = $pdo->query("SELECT * FROM suppliers WHERE status = 'active' ORDER BY supplier_name ASC")->fetchAll();
?>

<h2>Stock-In (Acquisition)</h2>
<hr>

<?= $message ?>

<div class="card shadow">
    <div class="card-body">
        <form method="POST">
            <div class="row">
                <div class="col-md-6 mb-3">
                    <label class="form-label">Item</label>
                    <select name="item_id" class="form-select" required>
                        <option value="">Select Item...</option>
                        <?php foreach ($items as $i): ?>
                            <option value="<?= $i['item_id'] ?>"><?= htmlspecialchars($i['item_name']) ?> (<?= htmlspecialchars($i['item_code']) ?>)</option>
                        <?php endforeach; ?>
                    </select>
                </div>
                <div class="col-md-6 mb-3">
                    <label class="form-label">Supplier</label>
                    <select name="supplier_id" class="form-select">
                        <option value="">Select Supplier (Optional)...</option>
                        <?php foreach ($suppliers as $s): ?>
                            <option value="<?= $s['supplier_id'] ?>"><?= htmlspecialchars($s['supplier_name']) ?></option>
                        <?php endforeach; ?>
                    </select>
                </div>
            </div>
            <div class="row">
                <div class="col-md-4 mb-3">
                    <label class="form-label">Quantity</label>
                    <input type="number" name="quantity" class="form-control" min="1" required>
                </div>
                <div class="col-md-4 mb-3">
                    <label class="form-label">Unit Cost</label>
                    <input type="number" name="unit_cost" class="form-control" step="0.01" min="0" required>
                </div>
                <div class="col-md-4 mb-3">
                    <label class="form-label">Received Date</label>
                    <input type="date" name="received_date" class="form-control" value="<?= date('Y-m-d') ?>" required>
                </div>
            </div>
            <div class="mb-3">
                <label class="form-label">Batch Reference / Invoice No.</label>
                <input type="text" name="batch_ref" class="form-control">
            </div>
            <div class="d-grid">
                <button type="submit" class="btn btn-success btn-lg">Process Stock-In</button>
            </div>
        </form>
    </div>
</div>

<?php require_once __DIR__ . '/../includes/footer.php'; ?>
