import profil from '../data/profil.js';

/**
 * @param {import("express").Request} _req
 * @param {import("express").Response} res
 */
export const getProfil = (_req, res) => {
    res.json({
        status: 'success',
        message: 'Data profil berhasil diambil',
        data: profil
    });
};