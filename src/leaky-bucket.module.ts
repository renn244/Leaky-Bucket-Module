import { DynamicModule, Global, Module } from "@nestjs/common";
import CAPACITY from "./constants/CAPACITY.constant";
import LEAK_RATE from "./constants/LEAK_RATE.constant";
import { LeakybucketOptions } from "./interface/LeakyBucketOptions.interface";
import { LeakyBucketGuard } from "./leaky-bucket.guard";
import { LeakyBucketService } from "./leaky-bucket.service";

@Global()
@Module({})
export class LeakyBucketModule {
    static forRoot(options: LeakybucketOptions): DynamicModule {
        return {
            module: LeakyBucketModule,
            providers: [
                {
                    provide: CAPACITY,
                    useValue: options.capacity ?? 10
                },
                {
                    provide: LEAK_RATE,
                    useValue: options.leakRate ?? 1
                },
                LeakyBucketService,
                LeakyBucketGuard,
            ],
            exports: [LeakyBucketService, LeakyBucketGuard]
        }
    }
}