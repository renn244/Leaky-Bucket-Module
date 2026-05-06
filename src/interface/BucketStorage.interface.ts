
interface BucketStorage {
    /**
     * The Count of Request that has been used
     */
    count: number;

    /**
     * The last time the storage is updated
     */
    last_updated_at: Date
}