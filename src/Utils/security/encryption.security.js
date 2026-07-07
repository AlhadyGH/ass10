import crypto from "node:crypto";
import { ENC_KEY } from "../../config/config.service.js";

const IV_lENGTH = 16;

const ENCRYPTION_KEY = Buffer.from(ENC_KEY, "hex");


export const encrypt = (text) => {
    const iv = crypto.randomBytes(IV_lENGTH);

    const cipher = crypto.createCipheriv("aes-256-cbc", ENCRYPTION_KEY, iv);

    let encryptedData = cipher.update(text, "utf-8", "hex");
    encryptedData += cipher.final("hex");

    return `${iv.toString("hex")}:${encryptedData}`;
};


export const decrypt = (text) => {
    const [ivHex, encryptedData] = text.split(":");
    const binaryLikeIV = Buffer.from(ivHex, "hex");

    const decipher = crypto.createDecipheriv("aes-256-cbc", ENCRYPTION_KEY, binaryLikeIV);

    let decryptedData = decipher.update(encryptedData, "hex", "utf-8");
    decryptedData += decipher.final("utf-8");

    return decryptedData;
};