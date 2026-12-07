---
sidebar_label: "Transactions"
---

# Transaction Management

**Critical Rule**: All database operations MUST run inside `inTransaction()`.

## Why Transactions Matter

- ✅ **Atomicity**: All operations succeed or all fail
- ✅ **Auto-rollback**: Errors automatically rollback changes
- ✅ **Data Consistency**: Prevents partial updates
- ✅ **Isolation**: Operations don't interfere with each other

**Backend support**: Postgres and CockroachDB run every `inTransaction()` in a real database transaction (BEGIN, then COMMIT on success or ROLLBACK on error). MongoDB (`withMongoDB`) does **not** open a transaction yet: the callback runs on the plain connection.

**Only `em` is transactional**: work done through the `em` passed to the callback is part of the transaction. Repositories or connections obtained any other way are not.

---

## Basic Transaction Pattern

```typescript
public async createShop(data: CreateShopRequest): Promise<Shop> {
  const response = await this._persistenceContext.inTransaction(
    async (em: EntityManager) => {
      const shop = em.create(models.Shop, data);
      await em.save(shop);
      return shop;
    }
  );
  return response as Shop;
}
```

---

## Transaction with Validation

```typescript
public async createShop(data: CreateShopRequest): Promise<Shop> {
  const response = await this._persistenceContext.inTransaction(
    async (em: EntityManager) => {
      // Validate input
      if (!data.shop_name || !data.partner_uid) {
        throw new errors.APIError(400, "BAD_REQUEST", "Required fields missing");
      }

      // Check for duplicates
      const existing = await em.findOne(models.Shop, {
        where: { shop_name: data.shop_name, partner_uid: data.partner_uid },
      });

      if (existing) {
        throw new errors.APIError(409, "CONFLICT", "Shop already exists");
      }

      // Create and save
      const shop = em.create(models.Shop, data);
      await em.save(shop);
      return shop;
    }
  );
  return response as Shop;
}
```

---

## Read Pattern

```typescript
public async getShopById(id: string): Promise<Shop> {
  const response = await this._persistenceContext.inTransaction(
    async (em: EntityManager) => {
      const shop = await em.findOne(models.Shop, {
        where: { uid: id },
      });

      if (!shop) {
        throw new errors.APIError(404, "NOT_FOUND", "Shop not found");
      }

      return shop;
    }
  );
  return response as Shop;
}
```

---

## Update Pattern

```typescript
public async updateShop(id: string, data: UpdateShopRequest): Promise<Shop> {
  const response = await this._persistenceContext.inTransaction(
    async (em: EntityManager) => {
      const shop = await em.findOne(models.Shop, {
        where: { uid: id },
      });

      if (!shop) {
        throw new errors.APIError(404, "NOT_FOUND", "Shop not found");
      }

      Object.assign(shop, data);
      await em.save(shop);
      return shop;
    }
  );
  return response as Shop;
}
```

---

## Delete Pattern

```typescript
public async deleteShop(id: string): Promise<void> {
  await this._persistenceContext.inTransaction(
    async (em: EntityManager) => {
      const shop = await em.findOne(models.Shop, {
        where: { uid: id },
      });

      if (!shop) {
        throw new errors.APIError(404, "NOT_FOUND", "Shop not found");
      }

      await em.remove(shop);
    }
  );
}
```

---

## Transaction with Relationships

```typescript
public async getShopWithWorkingHours(shopUid: string): Promise<Shop> {
  const response = await this._persistenceContext.inTransaction(
    async (em: EntityManager) => {
      const shop = await em.findOne(models.Shop, {
        where: { uid: shopUid },
        relations: ["workingHours"], // Load relationship
      });

      if (!shop) {
        throw new errors.APIError(404, "NOT_FOUND", "Shop not found");
      }

      return shop;
    }
  );
  return response as Shop;
}
```

---

## Nested Transactions

A service method that calls `inTransaction()` can be called from inside another `inTransaction()`. The inner call receives the **same** `em` and joins the outer transaction; the outermost call commits or rolls back everything.

```typescript
public async createUser(data: CreateUserRequest): Promise<User> {
  return this._persistenceContext.inTransaction(async (em: EntityManager) => {
    const user = em.create(models.User, data);
    return em.save(user);
  });
}

public async createUserWithProfile(data: CreateUserWithProfileRequest): Promise<User> {
  return this._persistenceContext.inTransaction(async (em: EntityManager) => {
    const user = await this.createUser(data.user); // joins this transaction
    await em.save(em.create(models.Profile, { ...data.profile, user_uid: user.uid }));
    return user; // if the profile save throws, the user insert is rolled back too
  });
}
```

Nesting is tracked per async flow, so concurrent requests never share a transaction.

---

## Isolation Level

Pass an isolation level as the second argument (default: the database default, `READ COMMITTED` on Postgres):

```typescript
await this._persistenceContext.inTransaction(
  async (em: EntityManager) => {
    // ...
  },
  { isolationLevel: "SERIALIZABLE" },
);
```

Options are ignored on nested calls (the outer transaction's settings apply). On CockroachDB, `SERIALIZABLE` contention can abort a transaction with SQLSTATE `40001`; it is not retried automatically.

---

## Important Transaction Rules

| Do | Don't |
|----|-------|
| ✅ Always use `em` (EntityManager) | ❌ Use repositories directly |
| ✅ Let errors propagate | ❌ Catch errors inside transaction |
| ✅ Cast return type with `as Type` | ❌ Rely on rollback with MongoDB (no transaction yet) |
| ✅ Throw `APIError` for validation | ❌ Use try-catch inside `inTransaction()` |

---

## Development Checklist

- [ ] All database operations inside `inTransaction()`
- [ ] EntityManager (`em`) used for all database calls
- [ ] Return values cast to appropriate types
- [ ] No try-catch blocks inside transactions
- [ ] Errors thrown inside transaction auto-rollback (Postgres/CockroachDB)

## Related

- [Error Handling](./error-handling.context.md) - APIError usage
- [Examples](./examples.context.md) - Complete service example
