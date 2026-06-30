<?php
require_once __DIR__ . '/../includes/header.php';

$message = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = [
        'item_id' => $_POST['item_id'],
        'requested_qty' => $_POST['requested_qty'],
        'user_id' => $_SESSION['user_id'],
        'notes' => $_POST['notes']
    ];

    $result = ProcessStockOut($pdo, $data);
    if ($result['success']) {
        $message = '<div class="alert alert-success">Stock-Out processed successfully.</div>';
    } else {
        $message = '<div class="alert alert-danger">Error: ' . $result['message'] . '</div>';
    }
}

$items = $pdo->query("SELECT i.*, IFNULL(SUM(sb.quantity_remaining), 0) as current_stock
                      FROM items i
                      LEFT JOIN stock_batches sb ON i.item_id = sb.item_id
                      WHERE i.status = 'active'
                      GROUP BY i.item_id
                      ORDER BY i.item_name ASC")->fetchAll();
?>

<h2>Stock-Out (Issuance/Sale)</h2>
<hr>

<?= $message ?>

<div class="row">
    <div class="col-md-7">
        <div class="card shadow">
            <div class="card-body">
                <form method="POST">
                    <div class="mb-3">
                        <label class="form-label">Item to Issue</label>
                        <select name="item_id" class="form-select" id="item_select" required>
                            <option value="">Select Item...</option>
                            <?php foreach ($items as $i): ?>
                                <option value="<?= $i['item_id'] ?>" data-stock="<?= $i['current_stock'] ?>">
                                    <?= htmlspecialchars($i['item_name']) ?> (Stock: <?= $i['current_stock'] ?>)
                                </option>
                            <?php endforeach; ?>
                        </select>
                    </div>
                    <div class="mb-3">
                        <label class="form-label">Quantity</label>
                        <input type="number" name="requested_qty" class="form-control" min="1" id="qty_input" required>
                    </div>
                    <div class="mb-3">
                        <label class="form-label">Notes</label>
                        <textarea name="notes" class="form-control" rows="2"></textarea>
                    </div>
                    <div class="d-grid">
                        <button type="submit" class="btn btn-primary btn-lg">Process Stock-Out</button>
                    </div>
                </form>
            </div>
        </div>
    </div>
    <div class="col-md-5">
        <div class="card bg-light">
            <div class="card-header">FIFO Deduction Preview</div>
            <div class="card-body" id="preview_area">
                <p class="text-muted">Select an item and enter quantity to see deduction plan.</p>
            </div>
        </div>
    </div>
</div>

<script>
// Basic client-side stock check
document.getElementById('item_select').addEventListener('change', updatePreview);
document.getElementById('qty_input').addEventListener('input', updatePreview);

function updatePreview() {
    const select = document.getElementById('item_select');
    const qty = parseInt(document.getElementById('qty_input').value) || 0;
    const preview = document.getElementById('preview_area');

    if (select.value && qty > 0) {
        const option = select.options[select.selectedIndex];
        const stock = parseInt(option.getAttribute('data-stock'));

        if (qty > stock) {
            preview.innerHTML = `<div class="alert alert-warning">Warning: Requested quantity (${qty}) exceeds available stock (${stock}).</div>`;
        } else {
            preview.innerHTML = `<div class="alert alert-info">Deduction plan will follow First-In-First-Out (FIFO) logic using available batches.</div>`;
        }
    }
}
</script>

<?php require_once __DIR__ . '/../includes/footer.php'; ?>
