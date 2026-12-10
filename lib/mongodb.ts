import mongoose from "mongoose";

interface MongooseCache {
    conn: typeof mongoose | null;
    promise: Promise<typeof mongoose> | null;
}

// Reuse the cache across hot reloads instead of creating a new connection.
const globalForMongoose = globalThis as typeof globalThis & {
    mongooseCache?: MongooseCache;
};

const cached: MongooseCache = globalForMongoose.mongooseCache ?? {
    conn: null,
    promise: null,
};

globalForMongoose.mongooseCache = cached;

/**
 * Establishes a cached Mongoose connection to MongoDB.
 * Call this once at the beginning of server-side database operations.
 */
export async function connectToDatabase(): Promise<typeof mongoose> {
    if (cached.conn) {
        return cached.conn;
    }

    const mongoUri = process.env.MONGODB_URI;

    if (!mongoUri) {
        throw new Error(
            "MONGODB_URI is not defined. Add it to the environment variables."
        );
    }

    if (!cached.promise) {
        cached.promise = mongoose
            .connect(mongoUri, {
                bufferCommands: false,
            })
            .catch((error: unknown) => {
                // Allow a future request to retry after a failed connection attempt.
                cached.promise = null;
                throw error;
            });
    }

    cached.conn = await cached.promise;
    return cached.conn;
}
