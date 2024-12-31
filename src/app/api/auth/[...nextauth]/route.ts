import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { authConfig } from "@/features/auth/config/auth.config";

const handler = NextAuth(authConfig);

export { handler as GET, handler as POST };
