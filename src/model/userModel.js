import pool from '../config/db.js';

const create = async (email, password) => {
    const result = await pool.query(
        `INSERT INTO usuarios (email, password)
        VALUES ($1, $2)
        RETURNING id_usuarios, email`,
        [email, password]
    );

    return result.rows[0];
};


const findByEmail = async (email) => {
    const result = await pool.query(
        'SELECT * FROM usuarios WHERE email = $1',
        [email]
    );

    return result.rows[0];
};


// BUSCAR USUÁRIO PELO ID
const findById = async (id) => {
    const result = await pool.query(
        'SELECT * FROM usuarios WHERE id_usuarios = $1',
        [id]
    );

    return result.rows[0];
};


// ATUALIZAR USUÁRIO
const update = async (id, email, password) => {
    let query;
    let values;

    // Atualizar email e senha
    if (email && password) {
        query = `
            UPDATE usuarios
            SET email = $1, password = $2
            WHERE id_usuarios = $3
            RETURNING id_usuarios, email
        `;

        values = [email, password, id];
    }

    // Atualizar somente email
    else if (email) {
        query = `
            UPDATE usuarios
            SET email = $1
            WHERE id_usuarios = $2
            RETURNING id_usuarios, email
        `;

        values = [email, id];
    }

    // Atualizar somente senha
    else {
        query = `
            UPDATE usuarios
            SET password = $1
            WHERE id_usuarios = $2
            RETURNING id_usuarios, email
        `;

        values = [password, id];
    }

    const result = await pool.query(query, values);

    return result.rows[0];
};


// DELETAR USUÁRIO
const remove = async (id) => {
    await pool.query(
        'DELETE FROM usuarios WHERE id_usuarios = $1',
        [id]
    );
};


export default {
    create,
    findByEmail,
    findById,
    update,
    remove
};

