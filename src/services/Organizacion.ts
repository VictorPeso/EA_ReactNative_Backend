import mongoose from 'mongoose';
import Organizacion, { IOrganizacionModel, IOrganizacion } from '../models/Organizacion';
import AccionService from './Accion';

const createOrganizacion = async (data: Partial<IOrganizacion>): Promise<IOrganizacionModel> => {
    const organizacion = new Organizacion({
        _id: new mongoose.Types.ObjectId(),
        ...data
    });

    await AccionService.createAccion({
        action: 'CREATE',
        targettype: 'Organizacion',
        target: organizacion._id
    });

    return await organizacion.save();
};

const getOrganizacion = async (organizacionId: string): Promise<IOrganizacionModel | null> => {
    await AccionService.createAccion({
        action: 'READ',
        targettype: 'Organizacion',
        target: organizacionId as any
    });

    return await Organizacion.findById(organizacionId);
};

const getAllOrganizaciones = async (): Promise<IOrganizacionModel[]> => {
    return await Organizacion.find();
};

const updateOrganizacion = async (organizacionId: string, data: Partial<IOrganizacion>): Promise<IOrganizacionModel | null> => {
    const organizacion = await Organizacion.findById(organizacionId);
    if (organizacion) {
        organizacion.set(data);

        await AccionService.createAccion({
            action: 'UPDATE',
            targettype: 'Organizacion',
            target: organizacionId as any
        });

        return await organizacion.save();
    }
    return null;
};

const deleteOrganizacion = async (organizacionId: string): Promise<IOrganizacionModel | null> => {
    await AccionService.createAccion({
        action: 'DELETE',
        targettype: 'Organizacion',
        target: organizacionId as any
    });

    return await Organizacion.findByIdAndDelete(organizacionId);
};

const getOrganizacionConUsuarios = async (organizacionId: string) => {
    await AccionService.createAccion({
        action: 'READ',
        targettype: 'Organizacion',
        target: organizacionId as any
    });

    return await Organizacion.findById(organizacionId).populate('usuarios').lean();
};

const addUsuarioToOrganizacion = async (organizacionId: string | mongoose.Types.ObjectId, usuarioId: string | mongoose.Types.ObjectId) => {
    return await Organizacion.findByIdAndUpdate(organizacionId, { $push: { usuarios: usuarioId } });
};

const removeUsuarioFromOrganizacion = async (organizacionId: string | mongoose.Types.ObjectId, usuarioId: string | mongoose.Types.ObjectId) => {
    return await Organizacion.findByIdAndUpdate(organizacionId, { $pull: { usuarios: usuarioId } });
};

export default {
    createOrganizacion,
    getOrganizacion,
    getAllOrganizaciones,
    updateOrganizacion,
    deleteOrganizacion,
    getOrganizacionConUsuarios,
    addUsuarioToOrganizacion,
    removeUsuarioFromOrganizacion
};
