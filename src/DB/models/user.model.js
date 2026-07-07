import mongoose from "mongoose";


export const GenderEnum = {
    MALE: 1,
    FEMALE: 2
};


export const RoleEnum = {
    USER: 1,
    ADMIN: 2
};


export const ProviderEnum = {
    SYSTEM: 1,
    GOOGLE: 2
};



const userSchema = new mongoose.Schema(
    {

        firstName: {
            type: String,
            required: [true, "First name is required"],
            minlength: 2,
            maxlength: 50,
            trim: true
        },


        lastName: {
            type: String,
            required: [true, "Last name is required"],
            minlength: 2,
            maxlength: 50,
            trim: true
        },


        email: {
            type: String,
            required: [true, "Email is required"],
            unique: true,
            lowercase: true,
            trim: true
        },


        password: {
            type: String,

            required: function () {
                return this.provider === ProviderEnum.SYSTEM;
            },

            minlength: 6,
            maxlength: 100
        },


        DOB: {
            type: Date
        },


        phone: {
            type: String,
            trim: true
        },


        gender: {
            type: Number,
            enum: Object.values(GenderEnum),
            default: GenderEnum.MALE
        },


        role: {
            type: Number,
            enum: Object.values(RoleEnum),
            default: RoleEnum.USER
        },


        provider: {
            type: Number,
            enum: Object.values(ProviderEnum),
            default: ProviderEnum.SYSTEM
        },


        confirmEmail: {
            type: Date
        },


        profilePic: {
            type: String
        }

    },


    {
        timestamps: true,

        toJSON: {
            virtuals: true
        },

        toObject: {
            virtuals: true
        }
    }
);

userSchema.virtual("fullName")
    .get(function () {
        return this.firstName + " " + this.lastName;
    })
    .set(function (value) {
        const [firstName, ...rest] = value.split(" ");
        this.firstName = firstName;
        this.lastName = rest.join(" ");
    });
const User = mongoose.model("User", userSchema);


export default User;    