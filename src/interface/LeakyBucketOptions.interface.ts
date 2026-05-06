
export interface LeakybucketOptions {
    /**
     * The maximum amount of request that is allowed per bucket.
     * Default =  10
     */
    capacity?: number

    /**
     * The rate at which the bucket leaks per seconds.
     * Default = 1 // per seconds
     */
    leakRate?: number 
}