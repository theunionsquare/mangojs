// Fixture mirroring the handbook's data-source.ts pattern (migrations.context.md).
import { DataSource, EntitySchema } from "typeorm";
import { DatabaseManager } from "../../dist/index.js";

const User = new EntitySchema({
  name: "user",
  columns: { uid: { type: "uuid", primary: true, generated: "uuid" } },
});

export const dbConfig = {
  // Port 1 on loopback refuses immediately: the CLI loads this file, then fails to connect.
  connection: { url: "postgres://app:pw@127.0.0.1:1/main?sslmode=disable" },
  entities: [User],
  migrations: [],
  migrationsTableName: "_mangojs_migrations",
};

export default new DataSource(DatabaseManager.postgresDataSourceOptions(dbConfig));
