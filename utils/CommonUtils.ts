import crypto from "crypto-js";

export class CommonUtils {
    private readonly secretKey: string;

    constructor() {
        if (process.env.SECRET_KEY) {
            this.secretKey = process.env.SECRET_KEY;
        } else throw new Error("Secret key is required");
    }

    public encryptData(data: string) {
        return crypto.AES.encrypt(data, this.secretKey).toString();
    }

    public decryptData(data: string): string {
        const decrypted = crypto.AES.decrypt(
            data,
            this.secretKey
        );
        const dec = decrypted.toString(crypto.enc.Utf8);
        return decrypted.toString(crypto.enc.Utf8);
    }

}