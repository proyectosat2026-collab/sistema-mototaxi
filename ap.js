// Configura aquí la URL que te dé Cloudflare cuando publiques tu Worker
const API_URL = "https://tu-worker.workers.dev/api";

// --- LOGICA DE REGISTRO ---
document.getElementById('form-registro').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const datos = {
        nombre: document.getElementById('reg-nombre').value,
        cedula: document.getElementById('reg-cedula').value,
        placa_moto: document.getElementById('reg-placa').value
    };

    // Aquí harías el fetch POST hacia tu endpoint de registro
    console.log("Enviando registro de chofer...", datos);
});

// --- LÓGICA DE CONFIRMAR RUTA ---
document.getElementById('btn-confirmar').addEventListener('click', async () => {
    const choferId = 1; // ID temporal de prueba
    const rutaId = 101;  // ID temporal de prueba

    cambiarEstadoRuta(choferId, rutaId, 'En Curso');
});

// --- LÓGICA DE CANCELAR RUTA ---
document.getElementById('btn-cancelar').addEventListener('click', async () => {
    const choferId = 1;
    const rutaId = 101;

    cambiarEstadoRuta(choferId, rutaId, 'Cancelada');
});

// Función reutilizable para actualizar la nube
async function cambiarEstadoRuta(choferId, rutaId, nuevoEstado) {
    try {
        const respuesta = await fetch(`${API_URL}/ruta/estado`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                chofer_id: choferId,
                ruta_id: rutaId,
                nuevo_estado: nuevoEstado
            })
        });
        
        const data = await respuesta.json();
        if (data.success) {
            alert(`Estado actualizado con éxito: ${nuevoEstado}`);
        }
    } catch (error) {
        console.error("Error al conectar con la base de datos:", error);
    }
}