const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String
    },
    role: {
        type: String,
        enum: ['admin', 'technician', 'viewer']
    }
});

// Pre-hook para evitar eliminación si el usuario tiene dispositivos
userSchema.pre('deleteOne', { document: false, query: true }, async function(next) {
    const userId = this.getFilter()._id;
    const Device = mongoose.model('Device');

    const deviceCount = await Device.countDocuments({ ownerId: userId });

    if (deviceCount > 0) {
        return next(new Error('No se puede eliminar el usuario porque tiene dispositivos asignados'));
    }

    next();
});

module.exports = mongoose.model('User', userSchema);