const mongoose = require('mongoose');

const deviceSchema = new mongoose.Schema({
    serialNumber: {
        type: String,
        required: true,
        unique: true
    },
    model: {
        type: String
    },
    status: {
        type: String,
        enum: ['active', 'maintenance', 'offline']
    },
    installedAt: {
        type: Date
    },
    ownerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    zoneId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Zone'
    },
    sensors: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Sensor'
    }
});

// Función de validación de referencias
async function validateReferences(doc, next) {
    try {
        const User = mongoose.model('User');
        const Zone = mongoose.model('Zone');

        if (doc.ownerId) {
            const user = await User.findById(doc.ownerId);
            if (!user) {
                return next(new Error('Owner (User) does not exist.'));
            }
        }

        if (doc.zoneId) {
            const zone = await Zone.findById(doc.zoneId);
            if (!zone) {
                return next(new Error('Zone does not exist.'));
            }
        }

        next();
    } catch (error) {
        next(error);
    }
}

// Middleware para save
deviceSchema.pre('save', async function (next) {
    await validateReferences(this, next);
});

// Middleware para update
deviceSchema.pre('findOneAndUpdate', async function (next) {
    const update = this.getUpdate();
    const ownerId = update?.ownerId || this._conditions.ownerId;
    const zoneId = update?.zoneId || this._conditions.zoneId;

    if (ownerId || zoneId) {
        await validateReferences({ ownerId, zoneId }, next);
    } else {
        next();
    }
});

module.exports = mongoose.model('Device', deviceSchema);