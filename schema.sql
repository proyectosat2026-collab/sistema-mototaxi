CREATE TABLE IF NOT EXISTS choferes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    cedula TEXT UNIQUE NOT NULL,
    placa_moto TEXT,
    estado TEXT DEFAULT 'Inactivo'
);

CREATE TABLE IF NOT EXISTS rutas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    chofer_id INTEGER,
    punto_origen TEXT,
    punto_destino TEXT,
    estado TEXT DEFAULT 'Pendiente',
    FOREIGN KEY(chofer_id) REFERENCES choferes(id)
);