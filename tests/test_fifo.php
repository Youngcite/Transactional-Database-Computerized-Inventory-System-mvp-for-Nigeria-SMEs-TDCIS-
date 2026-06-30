<?php
// tests/test_fifo.php
require_once __DIR__ . '/../src/config/database.php';
require_once __DIR__ . '/../src/includes/functions.php';

echo "Starting FIFO Test...\n";

// 1. Setup - Create Category and Item
$pdo->exec("INSERT INTO categories (category_name) VALUES ('Test Category')");
$cat_id = $pdo->lastInsertId();
$pdo->exec("INSERT INTO items (item_code, item_name, category_id, unit) VALUES ('TEST01', 'Test Item', $cat_id, 'pcs')");
$item_id = $pdo->lastInsertId();

// 2. Stock-In Batch 1 (Oldest)
ProcessStockIn($pdo, [
    'item_id' => $item_id,
    'supplier_id' => null,
    'quantity' => 10,
    'unit_cost' => 100,
    'received_date' => '2026-01-01',
    'batch_ref' => 'B1',
    'user_id' => 1
]);

// 3. Stock-In Batch 2 (Newest)
ProcessStockIn($pdo, [
    'item_id' => $item_id,
    'supplier_id' => null,
    'quantity' => 10,
    'unit_cost' => 150,
    'received_date' => '2026-01-02',
    'batch_ref' => 'B2',
    'user_id' => 1
]);

echo "Stock-In completed. Total stock: 20.\n";

// 4. Process Stock-Out (15 units)
// Should take 10 from B1 (empty it) and 5 from B2 (leave 5)
$result = ProcessStockOut($pdo, [
    'item_id' => $item_id,
    'requested_qty' => 15,
    'user_id' => 1,
    'notes' => 'FIFO Test'
]);

if ($result['success']) {
    echo "Stock-Out 15 units successful.\n";
} else {
    echo "Stock-Out FAILED: " . $result['message'] . "\n";
    exit(1);
}

// 5. Verification
$stmt = $pdo->prepare("SELECT batch_ref, quantity_remaining FROM stock_batches WHERE item_id = ? ORDER BY received_date ASC");
$stmt->execute([$item_id]);
$batches = $stmt->fetchAll();

foreach ($batches as $b) {
    echo "Batch {$b['batch_ref']} remaining: {$b['quantity_remaining']}\n";
}

$b1 = $batches[0];
$b2 = $batches[1];

if ($b1['quantity_remaining'] == 0 && $b2['quantity_remaining'] == 5) {
    echo "FIFO VERIFICATION SUCCESS!\n";
} else {
    echo "FIFO VERIFICATION FAILED!\n";
    exit(1);
}
