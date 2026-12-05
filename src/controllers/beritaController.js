import berita from '../data/berita.js';

/**
 * @param {import("express").Request} _req
 * @param {import("express").Response} res
 */
export const getBerita = (_req, res) => {
    res.json({
        status: 'success',
        message: 'Data berita berhasil diambil',
        jumlah: berita.length,
        data: berita
    });
};