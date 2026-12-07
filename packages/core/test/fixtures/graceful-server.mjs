// Child process for the setGracefulShutdown() signal test.
import "reflect-metadata";
import { Builders, Container, INVERSITY_TYPES } from "../../dist/index.js";

const dbFactory = {
  dbConnection() {},
  async getConnection() { return {}; },
  getStatus() { return true; },
  async close() { console.log("DB_CLOSED"); },
};
Container.ContainerBuilder.create().bind(INVERSITY_TYPES.DatabaseManagerFactory).toValue(dbFactory).build();

const builder = await new Builders.ServerBuilder()
  .setPort(0)
  .setRoutes([])
  .setGracefulShutdown({ timeoutMs: 2000 })
  .build();
const server = builder.run();
server.on("listening", () => console.log("READY"));
