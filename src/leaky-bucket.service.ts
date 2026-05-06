import { Inject, Injectable } from "@nestjs/common";
import CAPACITY from "./constants/CAPACITY.constant";
import LEAK_RATE from "./constants/LEAK_RATE.constant";

@Injectable()
export class LeakyBucketService {
    constructor(
        @Inject(CAPACITY) private readonly capacity: number,
        @Inject(LEAK_RATE) private readonly leakRate: number,
    ) {}

    /**
     * key - ip_addres
     * value - BucketStorage (interface)
     */
    private bucketStorage = new Map<string, BucketStorage>();

    /**
     * Get the whole storage
     */
    get storage(): Map<string, BucketStorage> {
        return this.bucketStorage
    }

    /**
     * Get specific map base on the key
     */
    private getStorageByKey(key: string) {
        return this.storage.get(key) ?? null
    }

    private setStorage(key: string, storage: BucketStorage) {
        return this.storage.set(key, storage);
    }
 
    private calculateElapseTime(last_updated_at: Date) {
        const now = Date.now()
        const ONE_SECOND_IN_MILISECONDS = 1000;

        // formula elapsedTime = (now - last updated at) / 1k miliseconds (to convert to  real seconds)
        // sample is  based on miliseconds btw 
        return (now - last_updated_at.getTime()) / ONE_SECOND_IN_MILISECONDS;
    }

    private calculateCount(count: number, elapsedTime: number, leakRate: number) {
        return Math.max(0, count - (elapsedTime * leakRate))
    }

    public isAllowed(ip_address: string) {
        const getData: BucketStorage = this.getStorageByKey(ip_address) || { count: 0, last_updated_at: new Date() }
        
        const calculatedElapsedTime = this.calculateElapseTime(getData.last_updated_at);
        let count = this.calculateCount(getData.count, calculatedElapsedTime, this.leakRate);

        if(count < this.capacity) {
            count += 1;
            this.setStorage(ip_address, { count: count, last_updated_at: new Date() }) 

            return true
        } else {
            this.setStorage(ip_address, { count: count, last_updated_at: new Date() })

            return false
        }
    }

}