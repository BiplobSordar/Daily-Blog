import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import GitHubProvider from "next-auth/providers/github";
import axios from "axios";

export const authOptions = {
  providers: [

    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        try {
          const res = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/auth/login`, {
            email: credentials.email,
            password: credentials.password,
          });


          if (res.data?.user && res.data?.token) {
            const u = res.data.user;
            return {
              id: u.id,
              name: u.name,
              email: u.email,
              image: u.image || "",
              accessToken: res.data.token,
            };
          }

          return null;
        } catch (err) {
          throw new Error(err.response?.data?.error || "Login failed");
        }
      },
    }),


    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),


    GitHubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),
  ],

  pages: {
    signIn: "/auth/login",
    error: "/auth/login",
  },

  session: {
    strategy: "jwt",
  },

  callbacks: {

    async signIn({ user, account }) {
      if (account.provider !== "credentials") {
        try {
          const res = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/auth/oauth-login`, {
            name: user.name,
            email: user.email,
            image: user.image,
            provider: account.provider,
          });


          if (res.data?.user && res.data?.token) {
            user.id = res.data.user.id;
            user.accessToken = res.data.token;
          }
        } catch (err) {
          console.log("OAuth error:", err.message);
          return false;
        }
      }
      return true;
    },


    async jwt({ token, user }) {

      if (user) {
        token.id = user.id;
        token.accessToken = user.accessToken;
      }
      return token;
    },


    async session({ session, token }) {
      session.user.id = token.id;
      session.user.token = token.accessToken;
      return session;
    },
  },

  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
