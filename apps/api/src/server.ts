import { buildApp } from "./app";

const app = buildApp();

app
  .listen({ port: 4000, host: "0.0.0.0" })
  .then(() => app.log.info("API running on :4000"))
  .catch((error) => {
    app.log.error(error);
    process.exit(1);
  });
