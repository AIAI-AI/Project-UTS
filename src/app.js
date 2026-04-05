import { Hono } from "hono";
import { serveStatic } from "hono/bun";
import router from "./routes/web";

const app = new Hono();

// Static file (CSS)
app.use("/css/*", serveStatic({ root: "./src/public" }));

// Middleware untuk set currentPath (digunakan di layout.ejs untuk active menu)
app.use("*", async (c, next) => {
  c.set("currentPath", c.req.path);
  await next();
});

// Routes
app.route("/", router);

// Export server config
export default {
  port: 3000,
  fetch: app.fetch,
};