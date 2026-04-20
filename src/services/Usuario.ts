import mongoose from 'mongoose';
import Usuario, { IUsuarioModel, IUsuario } from '../models/Usuario';
import OrganizacionService from './Organizacion';
import AccionService from './Accion';

const createUsuario = async (data: Partial<IUsuario>): Promise<IUsuarioModel> => {
    const usuario = new Usuario({
        _id: new mongoose.Types.ObjectId(),
        ...data
    });
    const savedUsuario = await usuario.save();

    if (data.organizacion) {
        await OrganizacionService.addUsuarioToOrganizacion(data.organizacion as string, savedUsuario._id);
    }

    await AccionService.createAccion({
        action: 'CREATE',
        targettype: 'Usuario',
        target: savedUsuario._id
    });

    return savedUsuario;
};

const getUsuario = async (usuarioId: string): Promise<IUsuarioModel | null> => {
    await AccionService.createAccion({
        action: 'READ',
        targettype: 'Usuario',
        target: usuarioId as any
    });

    return await Usuario.findById(usuarioId).populate('organizacion');
};

const getAllUsuarios = async (): Promise<IUsuarioModel[]> => {
    return await Usuario.find().populate('organizacion');
};

const updateUsuario = async (usuarioId: string, data: Partial<IUsuario>): Promise<IUsuarioModel | null> => {
    const usuario = await Usuario.findById(usuarioId);
    if (usuario) {
        if (data.organizacion !== undefined) {
            const newOrg = data.organizacion ? data.organizacion.toString() : '';
            const oldOrg = usuario.organizacion ? usuario.organizacion.toString() : '';

            if (newOrg !== oldOrg) {
                if (oldOrg !== '') {
                    await OrganizacionService.removeUsuarioFromOrganizacion(usuario.organizacion, usuario._id);
                }
                if (newOrg !== '') {
                    await OrganizacionService.addUsuarioToOrganizacion(data.organizacion as string, usuario._id);
                }
            }
            if (newOrg === '') {
                data.organizacion = null as any;
            }
        }

        await AccionService.createAccion({
            action: 'UPDATE',
            targettype: 'Usuario',
            target: usuarioId as any
        });

        usuario.set(data);
        return await usuario.save();
    }
    return null;
};

const deleteUsuario = async (usuarioId: string): Promise<IUsuarioModel | null> => {
    const deletedUsuario = await Usuario.findByIdAndDelete(usuarioId);

    if (deletedUsuario && deletedUsuario.organizacion) {
        await OrganizacionService.removeUsuarioFromOrganizacion(deletedUsuario.organizacion, deletedUsuario._id);
    }

    await AccionService.createAccion({
        action: 'DELETE',
        targettype: 'Usuario',
        target: usuarioId as any
    });

    return deletedUsuario;
};

export default { createUsuario, getUsuario, getAllUsuarios, updateUsuario, deleteUsuario };
