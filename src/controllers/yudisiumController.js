import yudisium from '../data/yudisium.js';

/**
 * @param {import("express").Request} _req
 * @param {import("express").Response} res
 */
export const getYudisium = (_req, res) => {
    res.json({
        status: 'success',
        message: 'Data yudisium berhasil diambil',
        data: yudisium
    });
};