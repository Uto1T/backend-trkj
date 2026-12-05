import pedoman from '../data/pedoman.js';

/**
 * @param {import("express").Request} _req
 * @param {import("express").Response} res
 */
export const getPedoman = (_req, res) => {
    res.json({
        status: 'success',
        message: 'Data pedoman berhasil diambil',
        data: pedoman
    });
};