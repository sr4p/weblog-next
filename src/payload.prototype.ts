import { BasePayload } from 'payload'
import { RedisOptions } from 'ioredis'
import { RedisAdapter } from './adapter/redis'
import { SolrAdapter } from './adapter/solr'
import { SolrClientParams } from 'solr-client'

declare module 'payload' {
  interface BasePayload {
    InitRedis: (options: RedisOptions) => this
    redis: RedisAdapter

    InitSolr: (options: SolrClientParams) => this
    solr: SolrAdapter
  }
}

/* example use
  payload.redis.client.get('test')
  payload.solr.getSolrClient('news').ping()
*/

BasePayload.prototype.InitRedis = function (options: RedisOptions) {
  this.redis = new RedisAdapter(options)
  return this
}

BasePayload.prototype.InitSolr = function (options: SolrClientParams) {
  this.solr = new SolrAdapter(options)
  return this
}
