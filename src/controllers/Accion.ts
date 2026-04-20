import { NextFunction, Request, Response } from 'express';
import AccionService from '../services/Accion';

const createAccion = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const savedAccion = await AccionService.createAccion(req.body);
        return res.status(201).json(savedAccion);
    } catch (error) {
        return res.status(500).json({ error });
    }
};

const readAccion = async (req: Request, res: Response, next: NextFunction) => {
    const accionId = req.params.accionId;

    try {
        const accion = await AccionService.getAccion(accionId);
        return accion ? res.status(200).json(accion) : res.status(404).json({ message: 'not found' });
    } catch (error) {
        return res.status(500).json({ error });
    }
};

const readAll = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const acciones = await AccionService.getAllAcciones();
        return res.status(200).json(acciones);
    } catch (error) {
        return res.status(500).json({ error });
    }
};

const updateAccion = async (req: Request, res: Response, next: NextFunction) => {
    const accionId = req.params.accionId;
    try {
        const updatedAccion = await AccionService.updateAccion(accionId, req.body);
        return updatedAccion ? res.status(201).json(updatedAccion) : res.status(404).json({ message: 'not found' });
    } catch (error) {
        return res.status(500).json({ error });
    }
};

const deleteAccion = async (req: Request, res: Response, next: NextFunction) => {
    const accionId = req.params.accionId;

    try {
        const accion = await AccionService.deleteAccion(accionId);
        return accion ? res.status(201).json(accion) : res.status(404).json({ message: 'not found' });
    } catch (error) {
        return res.status(500).json({ error });
    }
};

export default { createAccion, readAccion, readAll, updateAccion, deleteAccion };
