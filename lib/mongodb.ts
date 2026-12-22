import { MongoClient } from "mongodb"

const options = {}

let clientPromise: Promise<MongoClient> | null = null

function getClientPromise(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI
  if (!uri) {
    throw new Error("Por favor, adicione a variável MONGODB_URI no arquivo .env.local")
  }

  if (process.env.NODE_ENV === "development") {
    const globalWithMongo = global as typeof globalThis & {
      _mongoClientPromise?: Promise<MongoClient>
    }

    if (!globalWithMongo._mongoClientPromise) {
      const client = new MongoClient(uri, options)
      globalWithMongo._mongoClientPromise = client.connect()
    }
    return globalWithMongo._mongoClientPromise!
  }

  if (!clientPromise) {
    const client = new MongoClient(uri, options)
    clientPromise = client.connect()
  }
  return clientPromise!
}

export async function connectDB() {
  const conn = await getClientPromise()
  return conn.db()
}