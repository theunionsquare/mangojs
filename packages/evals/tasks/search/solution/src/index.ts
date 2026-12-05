import "reflect-metadata";
import { Builders } from "@theunionsquare/mangojs-core";
import { HelloController } from "./routes/v1/hello.controller.js";
import { SearchController } from "./routes/v1/search.controller.js";

const app = await new Builders.ServerBuilder().setRoutes([HelloController, SearchController]).build();
const port = Number(process.env.PORT ?? 3000);
app.express!.instance.listen(port, () => console.log(`listening on :${port}`));
