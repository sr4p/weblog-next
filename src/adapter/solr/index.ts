import { createClient, Client, SolrClientParams } from 'solr-client'

export class SolrAdapter {
  private coreName: string[] = []
  private client: Client | null = null
  private isConnected: boolean = false
  private readonly config: SolrClientParams

  constructor(private defaultConfig: SolrClientParams) {
    this.config = {
      ...defaultConfig,
      host: defaultConfig.host || process.env.SOLR_HOST || 'localhost',
      port: defaultConfig.port || Number(process.env.SOLR_PORT || 80),
      path: defaultConfig.path || '/solr',
      solrVersion: defaultConfig.solrVersion || 8.0,
    }
  }

  getSolrClient(coreName: string, options?: SolrClientParams): Client {
    const client = createClient({
      ...this.config,
      ...options,
      core: coreName,
    })
    return client
  }

  getConfig(): SolrClientParams {
    return this.defaultConfig
  }

  async connect(coreName: string, options?: SolrClientParams): Promise<SolrAdapter> {
    try {
      if (this.isConnected && this.client) {
        return this
      }

      const clientConfig: SolrClientParams = {
        ...this.config,
        ...options,
        core: coreName,
      }

      this.client = createClient(clientConfig)
      this.isConnected = true

      await this.ping()

      return this
    } catch (error) {
      this.isConnected = false
      this.client = null
      throw new Error(
        `Failed to connect to Solr core '${coreName}': ${error instanceof Error ? error.message : 'Unknown error'}`,
      )
    }
  }

  async ping(): Promise<boolean> {
    if (!this.client) {
      throw new Error('Solr client not initialized. Call connect() first.')
    }

    try {
      const result = await this.client.ping()
      return !!result
    } catch (error) {
      this.isConnected = false
      throw new Error(
        `Solr ping failed: ${error instanceof Error ? error.message : 'Unknown error'}`,
      )
    }
  }

  get isReady(): boolean {
    return this.isConnected && this.client !== null
  }

  get clientInstance(): Client {
    if (!this.client || !this.isConnected) {
      throw new Error('Solr client not connected. Call connect() first.')
    }
    return this.client
  }

  disconnect(): void {
    this.client = null
    this.isConnected = false
  }
}
