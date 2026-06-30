<?php
// tests/test_acid.php
require_once __DIR__ . '/../src/config/database.php';
require_once __DIR__ . '/../src/includes/functions.php';

echo "Starting ACID Atomicity Test...\n";

// Get current transaction count
$initial_count = $pdo->query("SELECT COUNT(*) FROM transactions")->fetchColumn();

// Attempt an operation that will fail mid-way
// We will use ExecuteTransaction with a malformed SQL for the second operation
$operations = [
    [
        'sql' => "INSERT INTO categories (category_name) VALUES ('Will be rolled back')",
        'params' => []
    ],
    [
        'sql' => "INSERT INTO NON_EXISTENT_TABLE (col) VALUES (1)",
        'params' => []
    ]
];

$result = ExecuteTransaction($pdo, $operations);

if (!$result['success']) {
    echo "Transaction failed as expected: " . $result['message'] . "\n";
} else {
    echo "ERROR: Transaction should have failed but succeeded!\n";
    exit(1);
}

// Verify that the first operation was rolled back
$cat_check = $pdo->query("SELECT COUNT(*) FROM categories WHERE category_name = 'Will be rolled back'")->fetchColumn();

if ($cat_check == 0) {
    echo "ATOMICITY VERIFICATION SUCCESS: First operation was rolled back.\n";
} else {
    echo "ATOMICITY VERIFICATION FAILED: First operation was NOT rolled back!\n";
    exit(1);
}

// Verify transaction count hasn't increased
$final_count = $pdo->query("SELECT COUNT(*) FROM transactions")->fetchColumn();
if ($initial_count == $final_count) {
    echo "TRANSACTION COUNT VERIFICATION SUCCESS.\n";
} else {
    echo "TRANSACTION COUNT VERIFICATION FAILED.\n";
    exit(1);
}
