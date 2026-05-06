import { BadRequestException, CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { Request } from "express";
import { Observable } from "rxjs";
import { LeakyBucketException } from "./leaky-bucket.exception";
import { LeakyBucketService } from "./leaky-bucket.service";
import SKIP_LEAKY_BUCKET_KEY from "./constants/SKIP_LEAKY_BUCKET.constant";

@Injectable()
export class LeakyBucketGuard implements CanActivate {
    constructor(
        private readonly leakyBucketService: LeakyBucketService,
        private readonly reflector: Reflector
    ) {}

    canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
        const httpRequest: Request = context.switchToHttp().getRequest();
        const isSkip = this.reflector.get(SKIP_LEAKY_BUCKET_KEY, context.getHandler())

        if(isSkip) {
            return true
        }

        const ip_address = httpRequest.ip;

        if(!ip_address) {
            throw new BadRequestException('IP Address is required!')
        }

        if(!this.leakyBucketService.isAllowed(ip_address)) {
            throw new LeakyBucketException();
        }

        return true
    }
}