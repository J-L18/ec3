const pool = require('../database');

// Función para actualizar  miembros
const actualizarTotal = async (familia_id) => {
    const [resultado] = await pool.query(
        'SELECT COUNT(*) AS total FROM miembros WHERE familia_id = ?',
        [familia_id]
    );
    const total = resultado[0].total;

    await pool.query(
        'UPDATE familias SET total_miembros = ? WHERE id = ?',
        [total, familia_id]
    );
    return total;
};

//  Listar todas las familias con su total
const getFamilias = async (req, res) => {
    const [rows] = await pool.query('SELECT * FROM familias ORDER BY nombre_familia');
    res.json(rows);
};

//  Listar todos los miembros 
const getMiembros = async (req, res) => {
    const [rows] = await pool.query(`
        SELECT m.id, m.nombre, f.nombre_familia, f.id AS familia_id
        FROM miembros m
        JOIN familias f ON m.familia_id = f.id
        ORDER BY f.nombre_familia, m.nombre
    `);
    res.json(rows);
};

//  Agregar miembro
const crearMiembro = async (req, res) => {
    const { familia_id, nombre } = req.body;

    if (!familia_id || !nombre) {
        return res.status(400).json({ error: "familia_id y nombre son obligatorios" });
    }

    try {
        const [result] = await pool.query(
            'INSERT INTO miembros (familia_id, nombre) VALUES (?, ?)',
            [familia_id, nombre.trim()]
        );

        const nuevoTotal = await actualizarTotal(familia_id);

        res.status(201).json({
            mensaje: "Miembro agregado con éxito",
            miembro_id: result.insertId,
            familia_id,
            nombre,
            total_miembros_en_familia: nuevoTotal
        });
    } catch (error) {
        if (error.code === 'ER_NO_REFERENCED_ROW_2') {
            return res.status(400).json({ error: "La familia no existe" });
        }
        res.status(500).json({ error: error.message });
    }
};

//  Editar miembro 
const editarMiembro = async (req, res) => {
    const { id } = req.params;
    const { nombre, familia_id } = req.body;

    try {
        // Obtener familia actual
        const [actual] = await pool.query('SELECT familia_id FROM miembros WHERE id = ?', [id]);
        if (actual.length === 0) return res.status(404).json({ error: "Miembro no encontrado" });

        const familiaAnterior = actual[0].familia_id;

        // Actualizar
        await pool.query(
            'UPDATE miembros SET nombre = ?, familia_id = ? WHERE id = ?',
            [nombre || null, familia_id || familiaAnterior, id]
        );

        // Actualizar 
        await actualizarTotal(familiaAnterior);
        if (familia_id && familia_id !== familiaAnterior) {
            await actualizarTotal(familia_id);
        } else {
            await actualizarTotal(familiaAnterior);
        }

        res.json({ mensaje: "Miembro actualizado correctamente" });
    } catch (error) {Ñ
        res.status(500).json({ error: error.message });
    }
};

//  Eliminar miembro
const eliminarMiembro = async (req, res) => {
    const { id } = req.params;

    try {
        const [result] = await pool.query(
            'DELETE FROM miembros WHERE id = ?', 
            [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: "Miembro no encontrado" });
        }


        
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    getFamilias,
    getMiembros,
    crearMiembro,
    editarMiembro,
    eliminarMiembro
};