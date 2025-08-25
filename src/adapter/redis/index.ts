import { Redis, RedisOptions } from 'ioredis'
export class RedisAdapter {
  private redis: Redis

  constructor(options: RedisOptions) {
    this.redis = new Redis(options)
  }

  get client(): Redis {
    return this.redis
  }

  async get(key: string): Promise<string | null> {
    return await this.redis.get(key)
  }

  async set(key: string, value: string, ttl?: number): Promise<'OK'> {
    if (ttl) {
      return await this.redis.setex(key, ttl, value)
    }
    return await this.redis.set(key, value)
  }

  async del(key: string): Promise<number> {
    return await this.redis.del(key)
  }

  async exists(key: string): Promise<number> {
    return await this.redis.exists(key)
  }

  async flushall(): Promise<'OK'> {
    return await this.redis.flushall()
  }

  async disconnect(): Promise<void> {
    await this.redis.disconnect()
  }

  async ping(): Promise<string> {
    return await this.redis.ping()
  }
}
