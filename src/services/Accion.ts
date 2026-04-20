import mongoose from 'mongoose';
import Accion, { IAccionModel, IAccion } from '../models/Accion';
import UsuarionService from './Usuario';
import OrganizacionService from './Organizacion';

const createAccion = async (data: Partial<IAccion>): Promise<IAccionModel> => {
    const accion = new Accion({
        _id: new mongoose.Types.ObjectId(),
        ...data
    });
    const savedAccion = await accion.save();

    return savedAccion;
};

const getAccion = async (accionId: string): Promise<IAccionModel | null> => {
    return await Accion.findById(accionId).populate('target');
};

const getAllAcciones = async (): Promise<IAccionModel[]> => {
    return await Accion.find().populate('target');
};

const updateAccion = async (accionId: string, data: Partial<IAccion>): Promise<IAccionModel | null> => {
    const accion = await Accion.findById(accionId);
    if (accion) {
        accion.set(data);
        return await accion.save();
    }
    return null;
};

const deleteAccion = async (accionId: string): Promise<IAccionModel | null> => {
    const deletedAccion = await Accion.findByIdAndDelete(accionId);
    return deletedAccion;
};

export default { createAccion, getAccion, getAllAcciones, updateAccion, deleteAccion };
