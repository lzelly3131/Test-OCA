<?php
/** Bloque a corregir y encontrar el bug */
function diasMora($fechaVencimiento, $fechaPago) {
    $dias = (strtotime($fechaPago) - strtotime($fechaVencimiento)) / 86400;
    return $dias;
}


/** Bloque corregido */
function diasMora(string $fechaVencimiento, string $fechaPago): int
{
    $tsVencimiento = strtotime($fechaVencimiento);
    $tsPago = strtotime($fechaPago);

    if ($tsVencimiento === false || $tsPago === false) {
        throw new InvalidArgumentException("Fecha inválida.");
    }

    $dias = ($tsPago - $tsVencimiento) / 86400;

    // Si pagó a tiempo o antes de vencer, no hay mora (evita valores negativos)
    if ($dias <= 0) {
        return 0;
    }

    return (int) round($dias);
}