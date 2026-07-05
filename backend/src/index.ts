import { env } from "./lib/env";
import { createApp } from "./app";

const app = createApp();

app.listen(env.port, () => {
  // eslint-disable-next-line no-console
  console.log(`FitnessApp backend listening on port ${env.port}`);
});
