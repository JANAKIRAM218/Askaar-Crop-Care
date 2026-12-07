import fs from 'fs';
import path from 'path';
import AWS from 'aws-sdk';

export class FileService {
    private s3: AWS.S3 | null = null;

    constructor() {
        if (process.env.S3_BUCKET && process.env.S3_KEY && process.env.S3_SECRET) {
            this.s3 = new AWS.S3({
                accessKeyId: process.env.S3_KEY,
                secretAccessKey: process.env.S3_SECRET,
                region: process.env.S3_REGION,
            });
        }
    }

    async uploadFile(file: Express.Multer.File): Promise<string> {
        if (this.s3) {
            // Upload to S3
            const fileStream = fs.createReadStream(file.path);
            const uploadParams = {
                Bucket: process.env.S3_BUCKET!,
                Key: path.basename(file.path),
                Body: fileStream,
                ContentType: file.mimetype,
                ACL: 'public-read',
            };

            const result = await this.s3.upload(uploadParams).promise();
            // Clean up local file after S3 upload
            fs.unlinkSync(file.path);
            return result.Location;
        } else {
            // Return local URL
            return `${process.env.API_URL || 'http://localhost:4000'}/uploads/${path.basename(file.path)}`;
        }
    }
}

export const fileService = new FileService();
