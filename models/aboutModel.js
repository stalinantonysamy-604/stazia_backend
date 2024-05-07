import { model, Schema } from 'mongoose';

const aboutSchema = new Schema({
    bannerImage: [{
        type: String,
        required: true
    }],
    mainTitle: {
        type: String,
        required: true
    },
    visionTitle: {
        type: String,
        required: true
    },

    visionDescription: [{
        type: String,
        required: true
    }],
    visionVideo: [{
        type: String,
        required: true
    }],
    visonPoints: [
        {
            type: String,
            required: true

        }
    ],
    visionSubPoint: [{
        type: String,
        required: true

    }],
    storyHead: {
        type: String,
        required: true

    },
    storyDescription: [{
        type: String,
        required: true
    }],
    storyImage: [{
        type: String,
        required: true
    }],

    chooseHead: {
        type: String,
        required: true

    },
    chooseSideHead: {
        type: String,
        required: true

    },
    chooseDetails: [{
        chooseImage: [{
            type: String,
            required: true
        }],
        chooseSubHead: {
            type: String,
            required: true

        },
        chooseDescription: {
            type: String,
            required: true

        }

    }

    ],

    teamTitle: {
        type: String,
        required: true

    },
    teamDescription: {
        type: String,
        required: true

    },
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
        },
        socialMediaLinks: {
            faceBookLink: {
                type: String,

            },
            twitterLink: {
                type: String,

            },
            instagramLink: {
                type: String,

            },
            linkedInLink: {
                type: String,

            },
            facebookIcon: {
                type: String,

            },
            instagramIcon: {
                type: String
            },
            linkedIcon: {
                type: String
            }, twitterIcon: {
                type: String,
            }


        },
    }],
    partnerTitle: {
        type: String,
        required: true

    },
    partnerSubTitle: {
        type: String,
        required: true

    },
    partnersLogo: [{
        type: String,
        required: true

    }],




    isActive: {
        type: Boolean,
        required: true,
        default: true


    },


    createdAt: {
        type: Date,
        required: true,
        default: Date.now
    }
}, { timestamps: true });

const aboutModel = model('abouts', aboutSchema);
export default aboutModel;
