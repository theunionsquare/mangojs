import "reflect-metadata";
import { Builders } from "@theunionsquare/mangojs-core";
import { HelloController } from "./routes/v1/hello.controller.js";
import { VersionController } from "./routes/v1/version.controller.js";

const app = await new Builders.ServerBuilder().setRoutes([HelloController, VersionController]).build();
const port = Number(process.env.PORT ?? 3000);
app.express!.instance.listen(port, () => console.log(`listening on :${port}`));
