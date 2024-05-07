    import { Schema, model } from "mongoose";
    const accessModel = new Schema({
        roleName: {
            type:  Schema.Types.ObjectId,
            ref: 'roles'
        },
        sideBarId: [{
            sideBar: {
                type: Schema.Types.ObjectId,
                ref: 'Menu'
            },
            addAccess: {
                type: Boolean,
                default: false,
                required: true
            },
            viewAccess: {
                type: Boolean,
                default: false,
                required: true
            },
            editAccess: {
                type: Boolean,
                default: false,
                required: true
            },
            deleteAccess: {
                type: Boolean,
                default: false,
                required: true
            },
            excelAccess: {
                type: Boolean,
                default: false,
                required: true
            }
        }]
    });

    const accessModels = model(
        "roleaccess",
        accessModel
    );
    export default accessModels;