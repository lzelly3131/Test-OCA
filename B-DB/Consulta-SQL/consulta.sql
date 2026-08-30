SELECT TOP 5
    c.id,
    c.nombre,
    c.nit,
    SUM(p.monto) AS total_pagado
FROM clientes c
INNER JOIN pagos p ON p.cliente_id = c.id
WHERE p.fecha_pago >= DATEADD(DAY, -90, CAST(GETDATE() AS DATE))
GROUP BY c.id, c.nombre, c.nit
ORDER BY total_pagado DESC;