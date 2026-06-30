<?php
require_once __DIR__ . '/../includes/header.php';

$message = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (isset($_POST['add'])) {
        $code = $_POST['item_code'];
        $name = $_POST['item_name'];
        $cat_id = $_POST['category_id'];
        $unit = $_POST['unit'];
        $reorder = $_POST['reorder_level'];

        $stmt = $pdo->prepare("INSERT INTO items (item_code, item_name, category_id, unit, reorder_level) VALUES (?, ?, ?, ?, ?)");
        try {
            $stmt->execute([$code, $name, $cat_id, $unit, $reorder]);
            $message = '<div class="alert alert-success">Item added.</div>';
        } catch (Exception $e) {
            $message = '<div class="alert alert-danger">Error: ' . $e->getMessage() . '</div>';
        }
    }
}

$items = $pdo->query("SELECT i.*, c.category_name FROM items i JOIN categories c ON i.category_id = c.category_id WHERE i.status = 'active' ORDER BY i.item_name ASC")->fetchAll();
$categories = $pdo->query("SELECT * FROM categories ORDER BY category_name ASC")->fetchAll();
?>

<div class="d-flex justify-content-between align-items-center">
    <h2>Items</h2>
    <button type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#addModal">Add Item</button>
</div>
<hr>

<?= $message ?>

<table class="table table-bordered table-striped">
    <thead>
        <tr>
            <th>Code</th>
            <th>Name</th>
            <th>Category</th>
            <th>Unit</th>
            <th>Reorder Level</th>
            <th>Current Stock</th>
        </tr>
    </thead>
    <tbody>
        <?php foreach ($items as $i):
            $stock_stmt = $pdo->prepare("SELECT SUM(quantity_remaining) FROM stock_batches WHERE item_id = ?");
            $stock_stmt->execute([$i['item_id']]);
            $stock = $stock_stmt->fetchColumn() ?: 0;
        ?>
        <tr>
            <td><?= htmlspecialchars($i['item_code']) ?></td>
            <td><?= htmlspecialchars($i['item_name']) ?></td>
            <td><?= htmlspecialchars($i['category_name']) ?></td>
            <td><?= htmlspecialchars($i['unit']) ?></td>
            <td><?= $i['reorder_level'] ?></td>
            <td class="<?= $stock <= $i['reorder_level'] ? 'text-danger fw-bold' : '' ?>"><?= $stock ?></td>
        </tr>
        <?php endforeach; ?>
    </tbody>
</table>

<!-- Modal -->
<div class="modal fade" id="addModal" tabindex="-1">
    <div class="modal-dialog">
        <form method="POST">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">Add Item</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body">
                    <div class="mb-3">
                        <label class="form-label">Item Code (SKU)</label>
                        <input type="text" name="item_code" class="form-control" required>
                    </div>
                    <div class="mb-3">
                        <label class="form-label">Item Name</label>
                        <input type="text" name="item_name" class="form-control" required>
                    </div>
                    <div class="mb-3">
                        <label class="form-label">Category</label>
                        <select name="category_id" class="form-select" required>
                            <?php foreach ($categories as $c): ?>
                                <option value="<?= $c['category_id'] ?>"><?= htmlspecialchars($c['category_name']) ?></option>
                            <?php endforeach; ?>
                        </select>
                    </div>
                    <div class="mb-3">
                        <label class="form-label">Unit of Measure</label>
                        <input type="text" name="unit" class="form-control" placeholder="e.g. pcs, kg" required>
                    </div>
                    <div class="mb-3">
                        <label class="form-label">Reorder Level</label>
                        <input type="number" name="reorder_level" class="form-control" value="0" min="0" required>
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                    <button type="submit" name="add" class="btn btn-primary">Save</button>
                </div>
            </div>
        </form>
    </div>
</div>

<?php require_once __DIR__ . '/../includes/footer.php'; ?>
