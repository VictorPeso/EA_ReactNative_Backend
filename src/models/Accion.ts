import mongoose, { Document, Schema } from 'mongoose';

export interface IAccion {
    action: string;
    targettype: 'Usuario' | 'Organizacion';
    target: mongoose.Types.ObjectId;
}

export interface IAccionModel extends IAccion, Document {}

const AccionSchema: Schema = new Schema(
    {
        action: { type: String, required: true },
        targettype: { type: String, required: true, enum: ['Usuario', 'Organizacion'] },
        target: { type: Schema.Types.ObjectId, required: true, refPath: 'targettype' }
    },
    {
        timestamps: true,
        versionKey: false
    }
);

export default mongoose.model<IAccionModel>('Accion', AccionSchema);
