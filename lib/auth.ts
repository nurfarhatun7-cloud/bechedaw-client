import { betterAuth } from "better-auth";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { jwt } from "better-auth/plugins";
import { MongoClient, ObjectId } from "mongodb";

const client = new MongoClient(process.env.MONGODB_URI || "mongodb://localhost:27017");
const db = client.db(process.env.DB_NAME || "bechedaw");

export const auth = betterAuth({
  database: mongodbAdapter(db, { client }),
  emailAndPassword: { enabled: true, minPasswordLength: 6 },
  user: {
    modelName: "users",
    fields: { image: "profileImage" },
    additionalFields: {
      accountType: { type: "string", required: false, input: true },
      role: { type: "string", required: false, input: false },
      sellerStatus: { type: "string", required: false, input: false },
      isBanned: { type: "boolean", required: false, input: false, defaultValue: false },
    },
  },
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path !== "/sign-up/email") return;
      const password = String(ctx.body?.password ?? "");
      if (!/[a-z]/.test(password) || !/[A-Z]/.test(password)) {
        throw new APIError("BAD_REQUEST", { message: "Password needs an uppercase and a lowercase letter" });
      }
    }),
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          const isSeller = (user as { accountType?: string }).accountType === "sell";
          return {
            data: { ...user, role: isSeller ? "seller" : "user", sellerStatus: isSeller ? "pending" : null },
          };
        },
        after: async (user) => {
          if ((user as { role?: string }).role !== "seller") return;
          await db.collection("sellerApplications").insertOne({
            userId: new ObjectId(user.id),
            businessName: user.name,
            businessDescription: "",
            status: "pending",
            createdAt: new Date(),
          });
        },
      },
    },
  },
  plugins: [jwt()],
});