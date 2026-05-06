import { SetMetadata } from "@nestjs/common";
import SKIP_LEAKY_BUCKET_KEY from "./constants/SKIP_LEAKY_BUCKET.constant";

export const SkipLeakyBucket = SetMetadata(SKIP_LEAKY_BUCKET_KEY, true);