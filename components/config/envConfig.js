const dev = process.env.NODE_ENV !== "production";

export const server = dev
  ? "http://localhost:3007"
  : "https://nest-nextjs.vercel.app";

export const enviromentVerible = {
  backendUrl: process.env.NEXT_PUBLIC_SERVER_URL,
};
