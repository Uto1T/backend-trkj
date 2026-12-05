import dosen from '../data/dosen.js';

/**
 * @param {import("express").Request} _req
 * @param {import("express").Response} res
 */
export const getDosen = (_req, res) => {
    res.json({
        status: 'success',
        message: 'Data dosen berhasil diambil',
        jumlah: dosen.length,
        data: dosen
    });
};