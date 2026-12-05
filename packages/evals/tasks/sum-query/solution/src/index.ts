import "reflect-metadata";
import { Builders } from "@theunionsquare/mangojs-core";
import { HelloController } from "./routes/v1/hello.controller.js";
import { SumController } from "./routes/v1/sum.controller.js";

const app = await new Builders.ServerBuilder().setRoutes([HelloController, SumController]).build();
const port = Number(process.env.PORT ?? 3000);
app.express!.instance.listen(port, () => console.log(`listening on :${port}`));
