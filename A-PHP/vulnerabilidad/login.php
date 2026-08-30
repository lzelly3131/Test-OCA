<?php
/** Bloque a corregir */
function login($usuario, $clave) {
    global $conn; // conexión PDO
    $sql = "SELECT id, nombre, clave FROM usuarios
            WHERE usuario = '$usuario' AND clave = '$clave'";
    $result = $conn->query($sql);
    $row = $result->fetch(PDO::FETCH_ASSOC);
    if ($row) {
        return $row;
    } else {
        die("Error: usuario o clave incorrectos. Query: " . $sql);
    }
}


/** Bloque corregido */
function login($usuario, $clave) {
    global $conn; // conexión PDO

    $sql = "SELECT id, nombre, clave FROM usuarios WHERE usuario = :usuario LIMIT 1";
    $stmt = $conn->prepare($sql);
    $stmt->execute([':usuario' => $usuario]);
    $row = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($row && password_verify($clave, $row['clave'])) {
        unset($row['clave']); // nunca devolver o mostrar el hash
        return $row;
    }

    return false; // credenciales inválidas sin romper la aplicación
}
