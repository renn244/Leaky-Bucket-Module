import { HttpException, HttpStatus } from "@nestjs/common";

export const leakyBucketMessage = 'LeakyBucket: Too Many Request';

export class LeakyBucketException extends HttpException {
    constructor(message?: string) {
        super(
            message || leakyBucketMessage, 
            HttpStatus.TOO_MANY_REQUESTS
        );
    }
}