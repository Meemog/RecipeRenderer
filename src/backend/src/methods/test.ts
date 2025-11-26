import type { Response } from "express";

export async function getTestData(_: any, res: Response) {
    res.json({
        message: "test"
    });
};