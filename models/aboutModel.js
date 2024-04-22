import { model, Schema } from 'mongoose';

const aboutSchema = new Schema({
    bannerImage: [{
        type: String,
        required: true
    }],
    visionDescription: {
        type: String,
        required: true
    },
    visionVideo: [{
        type: String,
        required: true
    }],
    storyDescription: {
        type: String,
        required: true
    },
    storyImage: [{
        type: String,
        required: true
    }],
    companyStaff: [{
        employeeName: {
            type: String,
            required: true
        },
        employeeImage: [{
            type: String,
            required: true
        }],
        employeePosition: {
            type: String,
            required: true
        }
    }],
    // testimonial: {
    //     userId: {
    //         type: Schema.Types.ObjectId,
    //         ref: 'user'
    //     },
    //     description: String,
    //     role: {
    //         type: Schema.Types.ObjectId,
    //         ref: 'roles'
    //     }
    // },
    createdAt: {
        type: Date,
        required: true,
        default: Date.now
    }
}, { timestamps: true });

const aboutModel = model('abouts', aboutSchema);
export default aboutModel;
