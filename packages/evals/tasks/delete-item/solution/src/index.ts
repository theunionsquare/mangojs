import "reflect-metadata";
import { Builders } from "@theunionsquare/mangojs-core";
import { HelloController } from "./routes/v1/hello.controller.js";
import { ItemController } from "./routes/v1/item.controller.js";

const app = await new Builders.ServerBuilder().setRoutes([HelloController, ItemController]).build();
const port = Number(process.env.PORT ?? 3000);
app.express!.instance.listen(port, () => console.log(`listening on :${port}`));
