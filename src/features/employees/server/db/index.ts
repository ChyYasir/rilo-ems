// import mongoose from "mongoose";

// const MONGODB_URI = process.env.MONGODB_URI;

// if (!MONGODB_URI) {
//   throw new Error(
//     "Please define the MONGODB_URI environment variable inside .env.local"
//   );
// }

// let cached = global.mongoose || { conn: null, promise: null };

// if (!cached.conn) {
//   const opts = {
//     bufferCommands: false,
//   };

//   cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongoose) => {
//     return mongoose;
//   });

//   cached.conn = cached.promise;
// }

// global.mongoose = cached;

// async function dbConnect() {
//   if (!cached.conn) {
//     cached.conn = await cached.promise;
//   }
//   return cached.conn;
// }

// export default dbConnect;
