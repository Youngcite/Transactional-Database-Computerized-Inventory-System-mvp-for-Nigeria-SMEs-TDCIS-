<?php
// src/includes/functions.php

/**
 * Execute a series of database operations within a transaction.
 */
function ExecuteTransaction($pdo, $operations) {
    try {
        $pdo->beginTransaction();
        foreach ($operations as $op) {
            $stmt = $pdo->prepare($op['sql']);
            $stmt->execute($op['params'] ?? []);
        }
        $pdo->commit();
        return ['success' => true];
    } catch (Exception $e) {
        if ($pdo->inTransaction()) {
            $pdo->rollBack();
        }
        return ['success' => false, 'message' => $e->getMessage()];
    }
}

/**
 * Process Stock-In transaction
 */
function ProcessStockIn($pdo, $data) {
    // data: item_id, supplier_id, quantity, unit_cost, received_date, batch_ref, user_id
    try {
        $pdo->beginTransaction();

        // 1. Insert Transaction Header
        $stmt = $pdo->prepare("INSERT INTO transactions (transaction_type, user_id, reference_no) VALUES ('STOCK_IN', ?, ?)");
        $stmt->execute([$data['user_id'], $data['batch_ref']]);
        $transaction_id = $pdo->lastInsertId();

        // 2. Insert Stock Batch
        $stmt = $pdo->prepare("INSERT INTO stock_batches (item_id, supplier_id, received_date, unit_cost, quantity_received, quantity_remaining, batch_ref) VALUES (?, ?, ?, ?, ?, ?, ?)");
        $stmt->execute([
            $data['item_id'],
            $data['supplier_id'],
            $data['received_date'],
            $data['unit_cost'],
            $data['quantity'],
            $data['quantity'],
            $data['batch_ref']
        ]);
        $batch_id = $pdo->lastInsertId();

        // 3. Insert Transaction Line
        $stmt = $pdo->prepare("INSERT INTO transaction_lines (transaction_id, item_id, batch_id, quantity, unit_price) VALUES (?, ?, ?, ?, ?)");
        $stmt->execute([$transaction_id, $data['item_id'], $batch_id, $data['quantity'], $data['unit_cost']]);

        $pdo->commit();
        return ['success' => true];
    } catch (Exception $e) {
        if ($pdo->inTransaction()) $pdo->rollBack();
        return ['success' => false, 'message' => $e->getMessage()];
    }
}

/**
 * Process Stock-Out transaction with FIFO deduction logic
 */
function ProcessStockOut($pdo, $data) {
    // data: item_id, requested_qty, user_id, notes
    try {
        $pdo->beginTransaction();

        // PHASE 1: Pre-transaction availability validation
        $stmt = $pdo->prepare("SELECT SUM(quantity_remaining) as total_available FROM stock_batches WHERE item_id = ? AND quantity_remaining > 0");
        $stmt->execute([$data['item_id']]);
        $result = $stmt->fetch();
        $total_available = $result['total_available'] ?? 0;

        if ($total_available < $data['requested_qty']) {
            throw new Exception("Insufficient stock. Requested: {$data['requested_qty']}, Available: {$total_available}");
        }

        // PHASE 2: FIFO batch allocation
        $stmt = $pdo->prepare("SELECT batch_id, quantity_remaining, unit_cost FROM stock_batches WHERE item_id = ? AND quantity_remaining > 0 ORDER BY received_date ASC, batch_id ASC");
        $stmt->execute([$data['item_id']]);
        $batches = $stmt->fetchAll();

        $remaining_to_deduct = $data['requested_qty'];
        $deduction_plan = [];

        foreach ($batches as $batch) {
            if ($remaining_to_deduct <= 0) break;

            $deduction = min($batch['quantity_remaining'], $remaining_to_deduct);
            $deduction_plan[] = [
                'batch_id' => $batch['batch_id'],
                'amount' => $deduction,
                'unit_price' => $batch['unit_cost']
            ];
            $remaining_to_deduct -= $deduction;
        }

        if ($remaining_to_deduct > 0) {
             throw new Exception("Deduction plan incomplete. Internal consistency error.");
        }

        // PHASE 3: Atomic write execution
        $stmt = $pdo->prepare("INSERT INTO transactions (transaction_type, user_id, notes) VALUES ('STOCK_OUT', ?, ?)");
        $stmt->execute([$data['user_id'], $data['notes']]);
        $transaction_id = $pdo->lastInsertId();

        foreach ($deduction_plan as $entry) {
            // Update batch remaining quantity
            $stmt = $pdo->prepare("UPDATE stock_batches SET quantity_remaining = quantity_remaining - ? WHERE batch_id = ?");
            $stmt->execute([$entry['amount'], $entry['batch_id']]);

            // Insert transaction line
            $stmt = $pdo->prepare("INSERT INTO transaction_lines (transaction_id, item_id, batch_id, quantity, unit_price) VALUES (?, ?, ?, ?, ?)");
            $stmt->execute([$transaction_id, $data['item_id'], $entry['batch_id'], $entry['amount'], $entry['unit_price']]);
        }

        $pdo->commit();
        return ['success' => true];
    } catch (Exception $e) {
        if ($pdo->inTransaction()) $pdo->rollBack();
        return ['success' => false, 'message' => $e->getMessage()];
    }
}

/**
 * User Authentication
 */
function AuthenticateUser($pdo, $username, $password) {
    $stmt = $pdo->prepare("SELECT user_id, password_hash, role, status FROM users WHERE username = ?");
    $stmt->execute([$username]);
    $user = $stmt->fetch();

    if (!$user) return ['success' => false, 'message' => 'Invalid credentials'];
    if ($user['status'] === 'inactive') return ['success' => false, 'message' => 'Account suspended'];

    if (password_verify($password, $user['password_hash'])) {
        // In a real app, you would start a session here
        return ['success' => true, 'user' => $user];
    } else {
        return ['success' => false, 'message' => 'Invalid credentials'];
    }
}

/**
 * Get Low Stock Alerts
 */
function GetLowStockAlerts($pdo) {
    $sql = "SELECT i.item_id, i.item_code, i.item_name, i.reorder_level,
                   IFNULL(SUM(sb.quantity_remaining), 0) as current_stock
            FROM items i
            LEFT JOIN stock_batches sb ON i.item_id = sb.item_id
            WHERE i.status = 'active'
            GROUP BY i.item_id
            HAVING current_stock <= i.reorder_level";
    $stmt = $pdo->query($sql);
    return $stmt->fetchAll();
}
