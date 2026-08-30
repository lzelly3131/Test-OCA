<?php

/** Creacion de la funcion registrarPago */
function registrarPago(PDO $conn, int $clienteId, float $monto, string $formaPago, string $fechaPago): int
{
    if ($monto <= 0) {
        throw new InvalidArgumentException("El monto debe ser mayor a cero.");
    }

    try {
        $conn->beginTransaction();

        $sql = "INSERT INTO pagos (cliente_id, monto, forma_pago, fecha_pago)
                VALUES (:cliente_id, :monto, :forma_pago, :fecha_pago)";
        $stmt = $conn->prepare($sql);
        $stmt->execute([
            ':cliente_id' => $clienteId,
            ':monto'      => $monto,
            ':forma_pago' => $formaPago,
            ':fecha_pago' => $fechaPago,
        ]);

        $id = (int) $conn->lastInsertId();
        $conn->commit();

        return $id;
    } catch (Exception $e) {
        $conn->rollBack();
        throw $e; // La funcion permite que decidan como manejar el error.
    }
}