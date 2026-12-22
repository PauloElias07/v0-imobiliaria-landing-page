declare module "mongodb" {
  export class ObjectId {
    constructor(id?: string | number | ObjectId)
    toString(): string
  }
  export class MongoClient {
    constructor(uri: string, options?: Record<string, any>)
    connect(): Promise<MongoClient>
    db(name?: string): any
  }
}
