import {Ratelimit} from '@upstash/ratelimit'
import {Redis} from '@upstash/redis'
import dotenv from 'dotenv'

dotenv.config();

export const rateLimit = new Ratelimit({ // allows 100 requests per minute
    redis:Redis.fromEnv(),
    limiter:Ratelimit.slidingWindow(30,"20 s"),
})
