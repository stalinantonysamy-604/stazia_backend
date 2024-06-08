import mongoose from "mongoose";

const service_enquiry_Schema = new mongoose.Schema({
    serviceEnquiry: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "services"
    },
    email: {
        type: String
    },
    name: {
        type: String
    },
    phoneNumber: {
        type: Number
    },
    description: {
        type: String
    }, phdetail: {},
    isActive: {
        type: Boolean,
        default: true
    },
    isDelete: {
        type: Boolean,
        default: false
    },
}, { timestamps: true })

const service_enquiry = mongoose.model("serviceEnquirys", service_enquiry_Schema)

export default service_enquiry
