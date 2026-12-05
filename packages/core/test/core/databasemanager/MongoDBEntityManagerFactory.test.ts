import { test } from "node:test";
import assert from "node:assert/strict";
import "reflect-metadata";
// @ts-ignore built output (decorators are not supported by type stripping)
import { MongoDBEntityManagerFactory } from "../../../dist/core/databasemanager/MongoDBEntityManagerFactory.js";

test("MongoDBEntityManagerFactory accepts an explicit connection string without env vars", () => {
  const saved = process.env.MONGODB_CONNECTION_STRING;
  delete process.env.MONGODB_CONNECTION_STRING;
  try {
    assert.doesNotThrow(() => new MongoDBEntityManagerFactory("mongodb://localhost:27017/test"));
  } finally {
    if (saved !== undefined) process.env.MONGODB_CONNECTION_STRING = saved;
  }
});

test("MongoDBEntityManagerFactory throws when neither argument nor env is set", () => {
  const saved = process.env.MONGODB_CONNECTION_STRING;
  delete process.env.MONGODB_CONNECTION_STRING;
  try {
    assert.throws(() => new MongoDBEntityManagerFactory(), /missing connection string/);
  } finally {
    if (saved !== undefined) process.env.MONGODB_CONNECTION_STRING = saved;
  }
});

test("MongoDBEntityManagerFactory still falls back to MONGODB_CONNECTION_STRING", () => {
  const saved = process.env.MONGODB_CONNECTION_STRING;
  process.env.MONGODB_CONNECTION_STRING = "mongodb://localhost:27017/env";
  try {
    assert.doesNotThrow(() => new MongoDBEntityManagerFactory());
  } finally {
    if (saved === undefined) delete process.env.MONGODB_CONNECTION_STRING;
    else process.env.MONGODB_CONNECTION_STRING = saved;
  }
});
