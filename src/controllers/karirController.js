import karir from '../data/karir.js';

/**
 * @param {import("express").Request} _req
 * @param {import("express").Response} res
 */
export const getKarir = (_req, res) => {
    res.json({
        status: 'success',
        message: 'Data informasi karir berhasil diambil',
        jumlah: karir.length,
        data: karir
    });
};