import { Elysia } from "elysia";
import { db } from "./db";
import { users } from "./db/schema";

const app = new Elysia()
  .get("/", () => {
    return {
      message: "Hello Elysia + Bun!",
      info: "Gunakan endpoint /users untuk mengetes koneksi database."
    };
  })
  .get("/users", async () => {
    try {
      const allUsers = await db.select().from(users);
      return {
        success: true,
        data: allUsers,
      };
    } catch (error: any) {
      return {
        success: false,
        error: error.message || "Gagal menghubungkan ke database MySQL.",
      };
    }
  })
  .listen(3000);

console.log(
  `🦊 Elysia is running at http://${app.server?.hostname}:${app.server?.port}`
);
