import "reflect-metadata";
import { test } from "node:test";
import assert from "node:assert/strict";
import { Utils } from "../../../dist/index.js";

const r = Utils.redactConnectionString;

const cases: Array<[string, string, string]> = [
  ["postgres user+password", "postgres://app:s3cret@db:5432/main", "postgres://app:***@db:5432/main"],
  ["postgresql scheme, query kept", "postgresql://app:s3cret@db/main?sslmode=require", "postgresql://app:***@db/main?sslmode=require"],
  ["username only", "postgres://app@db/main", "postgres://app@db/main"],
  ["no credentials", "postgres://db:5432/main", "postgres://db:5432/main"],
  ["empty password", "postgres://app:@db/main", "postgres://app:***@db/main"],
  ["percent-encoded password", "postgres://app:p%40ss%2Fw@db/main", "postgres://app:***@db/main"],
  ["raw @ in password", "postgres://app:p@ss@db/main", "postgres://app:***@db/main"],
  ["raw ? and # in password", "postgres://app:p?s#s@db/main", "postgres://app:***@db/main"],
  ["@ only in query", "postgres://db:5432/main?application_name=a@b", "postgres://db:5432/main?application_name=a@b"],
  ["@ in query with credentials", "postgres://app:s3cret@db/main?application_name=a@b", "postgres://app:***@db/main?application_name=a@b"],
  ["sensitive query params", "postgres://db/main?sslmode=require&password=x&sslpassword=y&sslkey=z", "postgres://db/main?sslmode=require&password=***&sslpassword=***&sslkey=***"],
  ["cockroach options param", "postgresql://u:p@crdb:26257/defaultdb?sslmode=verify-full&options=--cluster%3Dabc", "postgresql://u:***@crdb:26257/defaultdb?sslmode=verify-full&options=***"],
  ["fragment kept", "postgres://u:p@db/main?password=x#frag", "postgres://u:***@db/main?password=***#frag"],
  ["mongodb multi-host", "mongodb://root:s3cret@h1:27017,h2:27017,h3/app?replicaSet=rs0", "mongodb://root:***@h1:27017,h2:27017,h3/app?replicaSet=rs0"],
  ["mongodb+srv", "mongodb+srv://root:s3cret@cluster0.example.net/app?retryWrites=true", "mongodb+srv://root:***@cluster0.example.net/app?retryWrites=true"],
  ["mongodb authMechanismProperties", "mongodb://h/app?authMechanism=MONGODB-AWS&authMechanismProperties=AWS_SESSION_TOKEN:tok", "mongodb://h/app?authMechanism=MONGODB-AWS&authMechanismProperties=***"],
  ["mongodb no path", "mongodb://root:s3cret@localhost:27017", "mongodb://root:***@localhost:27017"],
  ["key=value form", "host=db user=app password=s3cret dbname=main", "host=db user=app password=*** dbname=main"],
  ["key=value quoted password", "host=db password='with space' dbname=main", "host=db password=*** dbname=main"],
  ["key=value case-insensitive", "host=db PASSWORD = s3cret", "host=db PASSWORD = ***"],
];

for (const [name, input, expected] of cases) {
  test(`redactConnectionString: ${name}`, () => {
    assert.equal(r(input), expected);
  });
}

test("redactConnectionString: non-string and empty input", () => {
  assert.equal(r(undefined), "");
  assert.equal(r(null), "");
  assert.equal(r(42), "");
  assert.equal(r(""), "");
});

test("redactConnectionString: secret never survives in any case", () => {
  const secrets = ["s3cret", "p%40ss%2Fw", "ss@db", "s#s", "tok", "with space", "abc"];
  for (const [, input] of cases) {
    const out = r(input);
    for (const secret of secrets) {
      if (input.includes(secret)) assert.ok(!out.includes(secret), `${secret} leaked in ${out}`);
    }
  }
});
