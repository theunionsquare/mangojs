---
sidebar_label: Cache
---

# Cache

Caching utilities

## Classes

### Cache

<<<<<<< HEAD
Defined in: [packages/core/src/core/cache/Cache.ts:43](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/Cache.ts#L43)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Cache/index.md
Defined in: [packages/core/src/core/cache/Cache.ts:43](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/Cache.ts#L43)
========
Defined in: [packages/core/src/core/cache/Cache.ts:43](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/cache/Cache.ts#L43)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Cache/index.md
>>>>>>> origin/main

Generic TTL cache with LRU eviction.

This cache stores any type of data with configurable expiration time (TTL).
Each entry has automatic expiration and the cache implements LRU eviction
when the maximum size is reached.

Features:
- Automatic expiration based on TTL
- LRU eviction when max size is reached
- Performance metrics (hit rate, cache size)
- Periodic cleanup of expired entries
- Generic type support for any cached value

#### Example

```typescript
// Create cache for validation results
interface ValidationResult {
  passed: boolean;
  reason?: string;
}

const cache = new Cache<ValidationResult>({
  ttl: 120000,  // 2 minutes
  maxSize: 5000
});

// Get cached result
const result = cache.get('cache-key');

// Set with custom TTL
cache.set('cache-key', { passed: true }, 300000); // 5 minutes

// Get statistics
const stats = cache.getStats();
console.log(`Hit rate: ${stats.hitRate.toFixed(2)}%`);
```

#### Type Parameters

##### T

`T` = `any`

The type of values stored in the cache

#### Constructors

##### Constructor

```ts
new Cache<T>(options?): Cache<T>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/cache/Cache.ts:50](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/Cache.ts#L50)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Cache/index.md
Defined in: [packages/core/src/core/cache/Cache.ts:50](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/Cache.ts#L50)
========
Defined in: [packages/core/src/core/cache/Cache.ts:50](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/cache/Cache.ts#L50)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Cache/index.md
>>>>>>> origin/main

###### Parameters

###### options?

[`CacheOptions`](#cacheoptions) = `{}`

###### Returns

[`Cache`](#cache)\<`T`\>

#### Accessors

##### size

###### Get Signature

```ts
get size(): number;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/cache/Cache.ts:226](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/Cache.ts#L226)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Cache/index.md
Defined in: [packages/core/src/core/cache/Cache.ts:226](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/Cache.ts#L226)
========
Defined in: [packages/core/src/core/cache/Cache.ts:226](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/cache/Cache.ts#L226)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Cache/index.md
>>>>>>> origin/main

Get the current size of the cache.

###### Returns

`number`

Number of entries in cache

#### Methods

##### cleanExpired()

```ts
cleanExpired(): number;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/cache/Cache.ts:189](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/Cache.ts#L189)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Cache/index.md
Defined in: [packages/core/src/core/cache/Cache.ts:189](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/Cache.ts#L189)
========
Defined in: [packages/core/src/core/cache/Cache.ts:189](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/cache/Cache.ts#L189)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Cache/index.md
>>>>>>> origin/main

Clean up expired entries.
Should be run periodically to prevent memory leaks.

###### Returns

`number`

Number of expired entries removed

##### clear()

```ts
clear(): void;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/cache/Cache.ts:134](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/Cache.ts#L134)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Cache/index.md
Defined in: [packages/core/src/core/cache/Cache.ts:134](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/Cache.ts#L134)
========
Defined in: [packages/core/src/core/cache/Cache.ts:134](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/cache/Cache.ts#L134)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Cache/index.md
>>>>>>> origin/main

Clear all cached entries and reset statistics.

###### Returns

`void`

##### clearPattern()

```ts
clearPattern(pattern): number;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/cache/Cache.ts:156](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/Cache.ts#L156)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Cache/index.md
Defined in: [packages/core/src/core/cache/Cache.ts:156](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/Cache.ts#L156)
========
Defined in: [packages/core/src/core/cache/Cache.ts:156](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/cache/Cache.ts#L156)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Cache/index.md
>>>>>>> origin/main

Clear cache entries matching a pattern.
Useful when specific data changes and related cache entries should be invalidated.

###### Parameters

###### pattern

`string`

String pattern to match keys (uses includes())

###### Returns

`number`

Number of entries removed

###### Example

```typescript
// Clear all entries for a specific user
cache.clearPattern('user:123:');

// Clear all entries for a specific resource
cache.clearPattern(':resource:posts');
```

##### delete()

```ts
delete(key): boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/cache/Cache.ts:127](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/Cache.ts#L127)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Cache/index.md
Defined in: [packages/core/src/core/cache/Cache.ts:127](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/Cache.ts#L127)
========
Defined in: [packages/core/src/core/cache/Cache.ts:127](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/cache/Cache.ts#L127)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Cache/index.md
>>>>>>> origin/main

Delete a specific cache entry.

###### Parameters

###### key

`string`

Cache key

###### Returns

`boolean`

true if entry was deleted, false if it didn't exist

##### get()

```ts
<<<<<<< HEAD
get(key): T;
```

Defined in: [packages/core/src/core/cache/Cache.ts:63](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/Cache.ts#L63)
=======
get(key): T | undefined;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Cache/index.md
Defined in: [packages/core/src/core/cache/Cache.ts:63](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/Cache.ts#L63)
========
Defined in: [packages/core/src/core/cache/Cache.ts:63](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/cache/Cache.ts#L63)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Cache/index.md
>>>>>>> origin/main

Get cached value.
Returns undefined if not found or expired.

###### Parameters

###### key

`string`

Cache key

###### Returns

<<<<<<< HEAD
`T`
=======
`T` \| `undefined`
>>>>>>> origin/main

Cached value or undefined

##### getStats()

```ts
getStats(): CacheStats;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/cache/Cache.ts:172](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/Cache.ts#L172)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Cache/index.md
Defined in: [packages/core/src/core/cache/Cache.ts:172](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/Cache.ts#L172)
========
Defined in: [packages/core/src/core/cache/Cache.ts:172](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/cache/Cache.ts#L172)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Cache/index.md
>>>>>>> origin/main

Get cache statistics including hit rate.

###### Returns

[`CacheStats`](#cachestats)

Cache statistics object

##### has()

```ts
has(key): boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/cache/Cache.ts:109](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/Cache.ts#L109)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Cache/index.md
Defined in: [packages/core/src/core/cache/Cache.ts:109](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/Cache.ts#L109)
========
Defined in: [packages/core/src/core/cache/Cache.ts:109](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/cache/Cache.ts#L109)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Cache/index.md
>>>>>>> origin/main

Check if a key exists in the cache and is not expired.

###### Parameters

###### key

`string`

Cache key

###### Returns

`boolean`

true if key exists and is not expired

##### keys()

```ts
keys(): string[];
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/cache/Cache.ts:217](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/Cache.ts#L217)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Cache/index.md
Defined in: [packages/core/src/core/cache/Cache.ts:217](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/Cache.ts#L217)
========
Defined in: [packages/core/src/core/cache/Cache.ts:217](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/cache/Cache.ts#L217)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Cache/index.md
>>>>>>> origin/main

Get all cache keys.
Useful for debugging and testing.

###### Returns

`string`[]

Array of all cache keys

##### resetStats()

```ts
resetStats(): void;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/cache/Cache.ts:206](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/Cache.ts#L206)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Cache/index.md
Defined in: [packages/core/src/core/cache/Cache.ts:206](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/Cache.ts#L206)
========
Defined in: [packages/core/src/core/cache/Cache.ts:206](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/cache/Cache.ts#L206)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Cache/index.md
>>>>>>> origin/main

Reset statistics without clearing cache.

###### Returns

`void`

##### set()

```ts
set(
   key, 
   value, 
   ttl?): void;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/cache/Cache.ts:90](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/Cache.ts#L90)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Cache/index.md
Defined in: [packages/core/src/core/cache/Cache.ts:90](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/Cache.ts#L90)
========
Defined in: [packages/core/src/core/cache/Cache.ts:90](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/cache/Cache.ts#L90)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Cache/index.md
>>>>>>> origin/main

Set cached value with TTL.
If cache is at max size, oldest entry is removed (LRU).

###### Parameters

###### key

`string`

Cache key

###### value

`T`

Value to cache

###### ttl?

`number`

Optional TTL in milliseconds (overrides default)

###### Returns

`void`

## Interfaces

### CacheEntry

<<<<<<< HEAD
Defined in: [packages/core/src/core/cache/types.ts:5](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/types.ts#L5)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Cache/index.md
Defined in: [packages/core/src/core/cache/types.ts:5](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/types.ts#L5)
========
Defined in: [packages/core/src/core/cache/types.ts:5](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/cache/types.ts#L5)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Cache/index.md
>>>>>>> origin/main

Cache entry with expiration timestamp.

#### Type Parameters

##### T

`T`

The type of the cached value

#### Properties

##### expiresAt

```ts
expiresAt: number;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/cache/types.ts:9](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/types.ts#L9)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Cache/index.md
Defined in: [packages/core/src/core/cache/types.ts:9](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/types.ts#L9)
========
Defined in: [packages/core/src/core/cache/types.ts:9](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/cache/types.ts#L9)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Cache/index.md
>>>>>>> origin/main

Expiration timestamp in milliseconds

##### value

```ts
value: T;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/cache/types.ts:7](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/types.ts#L7)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Cache/index.md
Defined in: [packages/core/src/core/cache/types.ts:7](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/types.ts#L7)
========
Defined in: [packages/core/src/core/cache/types.ts:7](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/cache/types.ts#L7)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Cache/index.md
>>>>>>> origin/main

The cached value

***

### CacheOptions

<<<<<<< HEAD
Defined in: [packages/core/src/core/cache/types.ts:15](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/types.ts#L15)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Cache/index.md
Defined in: [packages/core/src/core/cache/types.ts:15](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/types.ts#L15)
========
Defined in: [packages/core/src/core/cache/types.ts:15](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/cache/types.ts#L15)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Cache/index.md
>>>>>>> origin/main

Configuration options for Cache.

#### Properties

##### maxSize?

```ts
optional maxSize: number;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/cache/types.ts:27](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/types.ts#L27)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Cache/index.md
Defined in: [packages/core/src/core/cache/types.ts:27](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/types.ts#L27)
========
Defined in: [packages/core/src/core/cache/types.ts:27](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/cache/types.ts#L27)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Cache/index.md
>>>>>>> origin/main

Maximum number of cache entries (prevents memory leaks).
When max is reached, oldest entries are removed (LRU).

###### Default

```ts
1000
```

##### ttl?

```ts
optional ttl: number;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/cache/types.ts:20](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/types.ts#L20)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Cache/index.md
Defined in: [packages/core/src/core/cache/types.ts:20](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/types.ts#L20)
========
Defined in: [packages/core/src/core/cache/types.ts:20](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/cache/types.ts#L20)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Cache/index.md
>>>>>>> origin/main

Default time-to-live in milliseconds.

###### Default

```ts
60000 (1 minute)
```

***

### CacheStats

<<<<<<< HEAD
Defined in: [packages/core/src/core/cache/types.ts:33](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/types.ts#L33)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Cache/index.md
Defined in: [packages/core/src/core/cache/types.ts:33](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/types.ts#L33)
========
Defined in: [packages/core/src/core/cache/types.ts:33](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/cache/types.ts#L33)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Cache/index.md
>>>>>>> origin/main

Cache statistics for monitoring and debugging.

#### Properties

##### hitRate

```ts
hitRate: number;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/cache/types.ts:39](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/types.ts#L39)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Cache/index.md
Defined in: [packages/core/src/core/cache/types.ts:39](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/types.ts#L39)
========
Defined in: [packages/core/src/core/cache/types.ts:39](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/cache/types.ts#L39)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Cache/index.md
>>>>>>> origin/main

Hit rate as a percentage (0-100)

##### hits

```ts
hits: number;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/cache/types.ts:35](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/types.ts#L35)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Cache/index.md
Defined in: [packages/core/src/core/cache/types.ts:35](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/types.ts#L35)
========
Defined in: [packages/core/src/core/cache/types.ts:35](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/cache/types.ts#L35)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Cache/index.md
>>>>>>> origin/main

Number of cache hits

##### maxSize

```ts
maxSize: number;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/cache/types.ts:43](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/types.ts#L43)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Cache/index.md
Defined in: [packages/core/src/core/cache/types.ts:43](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/types.ts#L43)
========
Defined in: [packages/core/src/core/cache/types.ts:43](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/cache/types.ts#L43)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Cache/index.md
>>>>>>> origin/main

Maximum allowed entries

##### misses

```ts
misses: number;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/cache/types.ts:37](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/types.ts#L37)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Cache/index.md
Defined in: [packages/core/src/core/cache/types.ts:37](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/types.ts#L37)
========
Defined in: [packages/core/src/core/cache/types.ts:37](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/cache/types.ts#L37)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Cache/index.md
>>>>>>> origin/main

Number of cache misses

##### size

```ts
size: number;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/cache/types.ts:41](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/types.ts#L41)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Cache/index.md
Defined in: [packages/core/src/core/cache/types.ts:41](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/cache/types.ts#L41)
========
Defined in: [packages/core/src/core/cache/types.ts:41](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/cache/types.ts#L41)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Cache/index.md
>>>>>>> origin/main

Current number of entries in cache
