import { createOne, findOne } from "../../DB/models/database.repository.js";
import { ConflictException, BadRequestException } from "../../Utils/respouns/error.response.js";
import { succesResponse } from "../../Utils/respouns/success.response.js";
import UserModel from "../../DB/models/user.model.js";
import { generateHash, compareHash } from "../../Utils/security/hash.security.js";
import { hashEnum } from "../../Utils/enums/security.enum.js";
import { encrypt } from "../../Utils/security/encryption.security.js";

export const singnup = async (req, res) => {
    const { firstName, lastName, email, password, phone } = req.body;

if (await findOne({ model: UserModel, filter: { email } }))
    throw ConflictException("user already exists");

    const hashedpassword = await generateHash({
        plainText: password,
        algorithm: hashEnum.BCRYPT,
    });

    const encryptPhone = encrypt(phone);

    const user = await createOne({
        model: UserModel,
        data: { firstName, lastName, email, password: hashedpassword, phone: encryptPhone }
    });

    const userObject = user.toObject();
    delete userObject.password;

    return succesResponse({ res, statusCode: 201, data: { user: userObject }, message: "User created successfully" });
};

export const login = async (req, res) => {
    const { email, password } = req.body;

    const user = await findOne({
        model: UserModel,
        filter: { email }
    });

    if (!user) {
        throw BadRequestException("Invalid email or password");
    }

    const isMatch = await compareHash({
        plainText: password,
        cipherText: user.password,
        algorithm: hashEnum.BCRYPT,
    });

    if (!isMatch) {
        throw BadRequestException("Invalid email or password");
    }

    const userObject = user.toObject();
    delete userObject.password;

    return succesResponse({
        res,
        statusCode: 200,
        data: { user: userObject },
        message: "Login successfully"
    });
};