import { SALT_ROUND } from "../../config/config.service.js";
import { hashEnum } from "../../Utils/enums/security.enum.js";
import bcrypt from "bcrypt";
import * as argon2 from "argon2";

export const generateHash = async ({
    plainText,
    saltRounds = Number(SALT_ROUND),
    algorithm = hashEnum.BCRYPT,
}) => {
    let hashResult = "";
    switch (algorithm) {
        case hashEnum.BCRYPT:
            hashResult = await bcrypt.hash(plainText, saltRounds);
            break;
        case hashEnum.ARGON2:
            hashResult = await argon2.hash(plainText);
            break;
        default:
            throw new Error("Unsupported hashing algorithm");
    }
    return hashResult;
};

export const compareHash = async ({
    plainText,
    cipherText,
    algorithm = hashEnum.BCRYPT,
}) => {
    let match = false;
    switch (algorithm) {
        case hashEnum.BCRYPT:
            match = await bcrypt.compare(plainText, cipherText);
            break;
        case hashEnum.ARGON2:
            match = await argon2.verify(cipherText, plainText);
            break;
        default:
            throw new Error("Unsupported hashing algorithm");
    }
    return match;
};