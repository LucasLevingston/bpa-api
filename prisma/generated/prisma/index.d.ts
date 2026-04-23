
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model HealthDepartment
 * 
 */
export type HealthDepartment = $Result.DefaultSelection<Prisma.$HealthDepartmentPayload>
/**
 * Model Establishment
 * 
 */
export type Establishment = $Result.DefaultSelection<Prisma.$EstablishmentPayload>
/**
 * Model Address
 * 
 */
export type Address = $Result.DefaultSelection<Prisma.$AddressPayload>
/**
 * Model Employment
 * 
 */
export type Employment = $Result.DefaultSelection<Prisma.$EmploymentPayload>
/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model Procedure
 * 
 */
export type Procedure = $Result.DefaultSelection<Prisma.$ProcedurePayload>

/**
 * Enums
 */
export namespace $Enums {
  export const Race: {
  WHITE: 'WHITE',
  BLACK: 'BLACK',
  BROWN: 'BROWN',
  YELLOW: 'YELLOW',
  INDIGENOUS: 'INDIGENOUS',
  NOT_INFORMED: 'NOT_INFORMED'
};

export type Race = (typeof Race)[keyof typeof Race]


export const UserRoleEnum: {
  USER: 'USER',
  ADMIN: 'ADMIN'
};

export type UserRoleEnum = (typeof UserRoleEnum)[keyof typeof UserRoleEnum]


export const EmploymentType: {
  SECRETARIAT: 'SECRETARIAT',
  ESTABLISHMENT: 'ESTABLISHMENT'
};

export type EmploymentType = (typeof EmploymentType)[keyof typeof EmploymentType]

}

export type Race = $Enums.Race

export const Race: typeof $Enums.Race

export type UserRoleEnum = $Enums.UserRoleEnum

export const UserRoleEnum: typeof $Enums.UserRoleEnum

export type EmploymentType = $Enums.EmploymentType

export const EmploymentType: typeof $Enums.EmploymentType

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more HealthDepartments
 * const healthDepartments = await prisma.healthDepartment.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient({
   *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
   * })
   * // Fetch zero or more HealthDepartments
   * const healthDepartments = await prisma.healthDepartment.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.healthDepartment`: Exposes CRUD operations for the **HealthDepartment** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more HealthDepartments
    * const healthDepartments = await prisma.healthDepartment.findMany()
    * ```
    */
  get healthDepartment(): Prisma.HealthDepartmentDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.establishment`: Exposes CRUD operations for the **Establishment** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Establishments
    * const establishments = await prisma.establishment.findMany()
    * ```
    */
  get establishment(): Prisma.EstablishmentDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.address`: Exposes CRUD operations for the **Address** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Addresses
    * const addresses = await prisma.address.findMany()
    * ```
    */
  get address(): Prisma.AddressDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.employment`: Exposes CRUD operations for the **Employment** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Employments
    * const employments = await prisma.employment.findMany()
    * ```
    */
  get employment(): Prisma.EmploymentDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.procedure`: Exposes CRUD operations for the **Procedure** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Procedures
    * const procedures = await prisma.procedure.findMany()
    * ```
    */
  get procedure(): Prisma.ProcedureDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.8.0
   * Query Engine version: 3c6e192761c0362d496ed980de936e2f3cebcd3a
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    HealthDepartment: 'HealthDepartment',
    Establishment: 'Establishment',
    Address: 'Address',
    Employment: 'Employment',
    User: 'User',
    Procedure: 'Procedure'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "healthDepartment" | "establishment" | "address" | "employment" | "user" | "procedure"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      HealthDepartment: {
        payload: Prisma.$HealthDepartmentPayload<ExtArgs>
        fields: Prisma.HealthDepartmentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.HealthDepartmentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthDepartmentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.HealthDepartmentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthDepartmentPayload>
          }
          findFirst: {
            args: Prisma.HealthDepartmentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthDepartmentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.HealthDepartmentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthDepartmentPayload>
          }
          findMany: {
            args: Prisma.HealthDepartmentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthDepartmentPayload>[]
          }
          create: {
            args: Prisma.HealthDepartmentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthDepartmentPayload>
          }
          createMany: {
            args: Prisma.HealthDepartmentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.HealthDepartmentCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthDepartmentPayload>[]
          }
          delete: {
            args: Prisma.HealthDepartmentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthDepartmentPayload>
          }
          update: {
            args: Prisma.HealthDepartmentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthDepartmentPayload>
          }
          deleteMany: {
            args: Prisma.HealthDepartmentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.HealthDepartmentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.HealthDepartmentUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthDepartmentPayload>[]
          }
          upsert: {
            args: Prisma.HealthDepartmentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$HealthDepartmentPayload>
          }
          aggregate: {
            args: Prisma.HealthDepartmentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateHealthDepartment>
          }
          groupBy: {
            args: Prisma.HealthDepartmentGroupByArgs<ExtArgs>
            result: $Utils.Optional<HealthDepartmentGroupByOutputType>[]
          }
          count: {
            args: Prisma.HealthDepartmentCountArgs<ExtArgs>
            result: $Utils.Optional<HealthDepartmentCountAggregateOutputType> | number
          }
        }
      }
      Establishment: {
        payload: Prisma.$EstablishmentPayload<ExtArgs>
        fields: Prisma.EstablishmentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.EstablishmentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EstablishmentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.EstablishmentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EstablishmentPayload>
          }
          findFirst: {
            args: Prisma.EstablishmentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EstablishmentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.EstablishmentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EstablishmentPayload>
          }
          findMany: {
            args: Prisma.EstablishmentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EstablishmentPayload>[]
          }
          create: {
            args: Prisma.EstablishmentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EstablishmentPayload>
          }
          createMany: {
            args: Prisma.EstablishmentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.EstablishmentCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EstablishmentPayload>[]
          }
          delete: {
            args: Prisma.EstablishmentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EstablishmentPayload>
          }
          update: {
            args: Prisma.EstablishmentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EstablishmentPayload>
          }
          deleteMany: {
            args: Prisma.EstablishmentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.EstablishmentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.EstablishmentUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EstablishmentPayload>[]
          }
          upsert: {
            args: Prisma.EstablishmentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EstablishmentPayload>
          }
          aggregate: {
            args: Prisma.EstablishmentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateEstablishment>
          }
          groupBy: {
            args: Prisma.EstablishmentGroupByArgs<ExtArgs>
            result: $Utils.Optional<EstablishmentGroupByOutputType>[]
          }
          count: {
            args: Prisma.EstablishmentCountArgs<ExtArgs>
            result: $Utils.Optional<EstablishmentCountAggregateOutputType> | number
          }
        }
      }
      Address: {
        payload: Prisma.$AddressPayload<ExtArgs>
        fields: Prisma.AddressFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AddressFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AddressPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AddressFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AddressPayload>
          }
          findFirst: {
            args: Prisma.AddressFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AddressPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AddressFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AddressPayload>
          }
          findMany: {
            args: Prisma.AddressFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AddressPayload>[]
          }
          create: {
            args: Prisma.AddressCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AddressPayload>
          }
          createMany: {
            args: Prisma.AddressCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AddressCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AddressPayload>[]
          }
          delete: {
            args: Prisma.AddressDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AddressPayload>
          }
          update: {
            args: Prisma.AddressUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AddressPayload>
          }
          deleteMany: {
            args: Prisma.AddressDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AddressUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AddressUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AddressPayload>[]
          }
          upsert: {
            args: Prisma.AddressUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AddressPayload>
          }
          aggregate: {
            args: Prisma.AddressAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAddress>
          }
          groupBy: {
            args: Prisma.AddressGroupByArgs<ExtArgs>
            result: $Utils.Optional<AddressGroupByOutputType>[]
          }
          count: {
            args: Prisma.AddressCountArgs<ExtArgs>
            result: $Utils.Optional<AddressCountAggregateOutputType> | number
          }
        }
      }
      Employment: {
        payload: Prisma.$EmploymentPayload<ExtArgs>
        fields: Prisma.EmploymentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.EmploymentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmploymentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.EmploymentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmploymentPayload>
          }
          findFirst: {
            args: Prisma.EmploymentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmploymentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.EmploymentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmploymentPayload>
          }
          findMany: {
            args: Prisma.EmploymentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmploymentPayload>[]
          }
          create: {
            args: Prisma.EmploymentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmploymentPayload>
          }
          createMany: {
            args: Prisma.EmploymentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.EmploymentCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmploymentPayload>[]
          }
          delete: {
            args: Prisma.EmploymentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmploymentPayload>
          }
          update: {
            args: Prisma.EmploymentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmploymentPayload>
          }
          deleteMany: {
            args: Prisma.EmploymentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.EmploymentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.EmploymentUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmploymentPayload>[]
          }
          upsert: {
            args: Prisma.EmploymentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EmploymentPayload>
          }
          aggregate: {
            args: Prisma.EmploymentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateEmployment>
          }
          groupBy: {
            args: Prisma.EmploymentGroupByArgs<ExtArgs>
            result: $Utils.Optional<EmploymentGroupByOutputType>[]
          }
          count: {
            args: Prisma.EmploymentCountArgs<ExtArgs>
            result: $Utils.Optional<EmploymentCountAggregateOutputType> | number
          }
        }
      }
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      Procedure: {
        payload: Prisma.$ProcedurePayload<ExtArgs>
        fields: Prisma.ProcedureFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ProcedureFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProcedurePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ProcedureFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProcedurePayload>
          }
          findFirst: {
            args: Prisma.ProcedureFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProcedurePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ProcedureFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProcedurePayload>
          }
          findMany: {
            args: Prisma.ProcedureFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProcedurePayload>[]
          }
          create: {
            args: Prisma.ProcedureCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProcedurePayload>
          }
          createMany: {
            args: Prisma.ProcedureCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ProcedureCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProcedurePayload>[]
          }
          delete: {
            args: Prisma.ProcedureDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProcedurePayload>
          }
          update: {
            args: Prisma.ProcedureUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProcedurePayload>
          }
          deleteMany: {
            args: Prisma.ProcedureDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ProcedureUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ProcedureUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProcedurePayload>[]
          }
          upsert: {
            args: Prisma.ProcedureUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ProcedurePayload>
          }
          aggregate: {
            args: Prisma.ProcedureAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProcedure>
          }
          groupBy: {
            args: Prisma.ProcedureGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProcedureGroupByOutputType>[]
          }
          count: {
            args: Prisma.ProcedureCountArgs<ExtArgs>
            result: $Utils.Optional<ProcedureCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * Prisma Accelerate URL allowing the client to connect through Accelerate instead of a direct database.
     */
    accelerateUrl?: string
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    healthDepartment?: HealthDepartmentOmit
    establishment?: EstablishmentOmit
    address?: AddressOmit
    employment?: EmploymentOmit
    user?: UserOmit
    procedure?: ProcedureOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type HealthDepartmentCountOutputType
   */

  export type HealthDepartmentCountOutputType = {
    establishments: number
    employments: number
  }

  export type HealthDepartmentCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    establishments?: boolean | HealthDepartmentCountOutputTypeCountEstablishmentsArgs
    employments?: boolean | HealthDepartmentCountOutputTypeCountEmploymentsArgs
  }

  // Custom InputTypes
  /**
   * HealthDepartmentCountOutputType without action
   */
  export type HealthDepartmentCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthDepartmentCountOutputType
     */
    select?: HealthDepartmentCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * HealthDepartmentCountOutputType without action
   */
  export type HealthDepartmentCountOutputTypeCountEstablishmentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: EstablishmentWhereInput
  }

  /**
   * HealthDepartmentCountOutputType without action
   */
  export type HealthDepartmentCountOutputTypeCountEmploymentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: EmploymentWhereInput
  }


  /**
   * Count Type EstablishmentCountOutputType
   */

  export type EstablishmentCountOutputType = {
    procedures: number
    employments: number
  }

  export type EstablishmentCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    procedures?: boolean | EstablishmentCountOutputTypeCountProceduresArgs
    employments?: boolean | EstablishmentCountOutputTypeCountEmploymentsArgs
  }

  // Custom InputTypes
  /**
   * EstablishmentCountOutputType without action
   */
  export type EstablishmentCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EstablishmentCountOutputType
     */
    select?: EstablishmentCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * EstablishmentCountOutputType without action
   */
  export type EstablishmentCountOutputTypeCountProceduresArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProcedureWhereInput
  }

  /**
   * EstablishmentCountOutputType without action
   */
  export type EstablishmentCountOutputTypeCountEmploymentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: EmploymentWhereInput
  }


  /**
   * Count Type AddressCountOutputType
   */

  export type AddressCountOutputType = {
    users: number
    healthDepartments: number
  }

  export type AddressCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    users?: boolean | AddressCountOutputTypeCountUsersArgs
    healthDepartments?: boolean | AddressCountOutputTypeCountHealthDepartmentsArgs
  }

  // Custom InputTypes
  /**
   * AddressCountOutputType without action
   */
  export type AddressCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AddressCountOutputType
     */
    select?: AddressCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * AddressCountOutputType without action
   */
  export type AddressCountOutputTypeCountUsersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
  }

  /**
   * AddressCountOutputType without action
   */
  export type AddressCountOutputTypeCountHealthDepartmentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: HealthDepartmentWhereInput
  }


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    proceduresAsPatient: number
    proceduresAsProfessional: number
    proceduresEntered: number
    employments: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    proceduresAsPatient?: boolean | UserCountOutputTypeCountProceduresAsPatientArgs
    proceduresAsProfessional?: boolean | UserCountOutputTypeCountProceduresAsProfessionalArgs
    proceduresEntered?: boolean | UserCountOutputTypeCountProceduresEnteredArgs
    employments?: boolean | UserCountOutputTypeCountEmploymentsArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountProceduresAsPatientArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProcedureWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountProceduresAsProfessionalArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProcedureWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountProceduresEnteredArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProcedureWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountEmploymentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: EmploymentWhereInput
  }


  /**
   * Models
   */

  /**
   * Model HealthDepartment
   */

  export type AggregateHealthDepartment = {
    _count: HealthDepartmentCountAggregateOutputType | null
    _min: HealthDepartmentMinAggregateOutputType | null
    _max: HealthDepartmentMaxAggregateOutputType | null
  }

  export type HealthDepartmentMinAggregateOutputType = {
    id: string | null
    name: string | null
    city: string | null
    state: string | null
    addressId: string | null
  }

  export type HealthDepartmentMaxAggregateOutputType = {
    id: string | null
    name: string | null
    city: string | null
    state: string | null
    addressId: string | null
  }

  export type HealthDepartmentCountAggregateOutputType = {
    id: number
    name: number
    city: number
    state: number
    addressId: number
    _all: number
  }


  export type HealthDepartmentMinAggregateInputType = {
    id?: true
    name?: true
    city?: true
    state?: true
    addressId?: true
  }

  export type HealthDepartmentMaxAggregateInputType = {
    id?: true
    name?: true
    city?: true
    state?: true
    addressId?: true
  }

  export type HealthDepartmentCountAggregateInputType = {
    id?: true
    name?: true
    city?: true
    state?: true
    addressId?: true
    _all?: true
  }

  export type HealthDepartmentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which HealthDepartment to aggregate.
     */
    where?: HealthDepartmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of HealthDepartments to fetch.
     */
    orderBy?: HealthDepartmentOrderByWithRelationInput | HealthDepartmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: HealthDepartmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` HealthDepartments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` HealthDepartments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned HealthDepartments
    **/
    _count?: true | HealthDepartmentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: HealthDepartmentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: HealthDepartmentMaxAggregateInputType
  }

  export type GetHealthDepartmentAggregateType<T extends HealthDepartmentAggregateArgs> = {
        [P in keyof T & keyof AggregateHealthDepartment]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateHealthDepartment[P]>
      : GetScalarType<T[P], AggregateHealthDepartment[P]>
  }




  export type HealthDepartmentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: HealthDepartmentWhereInput
    orderBy?: HealthDepartmentOrderByWithAggregationInput | HealthDepartmentOrderByWithAggregationInput[]
    by: HealthDepartmentScalarFieldEnum[] | HealthDepartmentScalarFieldEnum
    having?: HealthDepartmentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: HealthDepartmentCountAggregateInputType | true
    _min?: HealthDepartmentMinAggregateInputType
    _max?: HealthDepartmentMaxAggregateInputType
  }

  export type HealthDepartmentGroupByOutputType = {
    id: string
    name: string
    city: string
    state: string
    addressId: string | null
    _count: HealthDepartmentCountAggregateOutputType | null
    _min: HealthDepartmentMinAggregateOutputType | null
    _max: HealthDepartmentMaxAggregateOutputType | null
  }

  type GetHealthDepartmentGroupByPayload<T extends HealthDepartmentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<HealthDepartmentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof HealthDepartmentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], HealthDepartmentGroupByOutputType[P]>
            : GetScalarType<T[P], HealthDepartmentGroupByOutputType[P]>
        }
      >
    >


  export type HealthDepartmentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    city?: boolean
    state?: boolean
    addressId?: boolean
    address?: boolean | HealthDepartment$addressArgs<ExtArgs>
    establishments?: boolean | HealthDepartment$establishmentsArgs<ExtArgs>
    employments?: boolean | HealthDepartment$employmentsArgs<ExtArgs>
    _count?: boolean | HealthDepartmentCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["healthDepartment"]>

  export type HealthDepartmentSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    city?: boolean
    state?: boolean
    addressId?: boolean
    address?: boolean | HealthDepartment$addressArgs<ExtArgs>
  }, ExtArgs["result"]["healthDepartment"]>

  export type HealthDepartmentSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    city?: boolean
    state?: boolean
    addressId?: boolean
    address?: boolean | HealthDepartment$addressArgs<ExtArgs>
  }, ExtArgs["result"]["healthDepartment"]>

  export type HealthDepartmentSelectScalar = {
    id?: boolean
    name?: boolean
    city?: boolean
    state?: boolean
    addressId?: boolean
  }

  export type HealthDepartmentOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "city" | "state" | "addressId", ExtArgs["result"]["healthDepartment"]>
  export type HealthDepartmentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    address?: boolean | HealthDepartment$addressArgs<ExtArgs>
    establishments?: boolean | HealthDepartment$establishmentsArgs<ExtArgs>
    employments?: boolean | HealthDepartment$employmentsArgs<ExtArgs>
    _count?: boolean | HealthDepartmentCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type HealthDepartmentIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    address?: boolean | HealthDepartment$addressArgs<ExtArgs>
  }
  export type HealthDepartmentIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    address?: boolean | HealthDepartment$addressArgs<ExtArgs>
  }

  export type $HealthDepartmentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "HealthDepartment"
    objects: {
      address: Prisma.$AddressPayload<ExtArgs> | null
      establishments: Prisma.$EstablishmentPayload<ExtArgs>[]
      employments: Prisma.$EmploymentPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      city: string
      state: string
      addressId: string | null
    }, ExtArgs["result"]["healthDepartment"]>
    composites: {}
  }

  type HealthDepartmentGetPayload<S extends boolean | null | undefined | HealthDepartmentDefaultArgs> = $Result.GetResult<Prisma.$HealthDepartmentPayload, S>

  type HealthDepartmentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<HealthDepartmentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: HealthDepartmentCountAggregateInputType | true
    }

  export interface HealthDepartmentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['HealthDepartment'], meta: { name: 'HealthDepartment' } }
    /**
     * Find zero or one HealthDepartment that matches the filter.
     * @param {HealthDepartmentFindUniqueArgs} args - Arguments to find a HealthDepartment
     * @example
     * // Get one HealthDepartment
     * const healthDepartment = await prisma.healthDepartment.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends HealthDepartmentFindUniqueArgs>(args: SelectSubset<T, HealthDepartmentFindUniqueArgs<ExtArgs>>): Prisma__HealthDepartmentClient<$Result.GetResult<Prisma.$HealthDepartmentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one HealthDepartment that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {HealthDepartmentFindUniqueOrThrowArgs} args - Arguments to find a HealthDepartment
     * @example
     * // Get one HealthDepartment
     * const healthDepartment = await prisma.healthDepartment.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends HealthDepartmentFindUniqueOrThrowArgs>(args: SelectSubset<T, HealthDepartmentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__HealthDepartmentClient<$Result.GetResult<Prisma.$HealthDepartmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first HealthDepartment that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthDepartmentFindFirstArgs} args - Arguments to find a HealthDepartment
     * @example
     * // Get one HealthDepartment
     * const healthDepartment = await prisma.healthDepartment.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends HealthDepartmentFindFirstArgs>(args?: SelectSubset<T, HealthDepartmentFindFirstArgs<ExtArgs>>): Prisma__HealthDepartmentClient<$Result.GetResult<Prisma.$HealthDepartmentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first HealthDepartment that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthDepartmentFindFirstOrThrowArgs} args - Arguments to find a HealthDepartment
     * @example
     * // Get one HealthDepartment
     * const healthDepartment = await prisma.healthDepartment.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends HealthDepartmentFindFirstOrThrowArgs>(args?: SelectSubset<T, HealthDepartmentFindFirstOrThrowArgs<ExtArgs>>): Prisma__HealthDepartmentClient<$Result.GetResult<Prisma.$HealthDepartmentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more HealthDepartments that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthDepartmentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all HealthDepartments
     * const healthDepartments = await prisma.healthDepartment.findMany()
     * 
     * // Get first 10 HealthDepartments
     * const healthDepartments = await prisma.healthDepartment.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const healthDepartmentWithIdOnly = await prisma.healthDepartment.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends HealthDepartmentFindManyArgs>(args?: SelectSubset<T, HealthDepartmentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HealthDepartmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a HealthDepartment.
     * @param {HealthDepartmentCreateArgs} args - Arguments to create a HealthDepartment.
     * @example
     * // Create one HealthDepartment
     * const HealthDepartment = await prisma.healthDepartment.create({
     *   data: {
     *     // ... data to create a HealthDepartment
     *   }
     * })
     * 
     */
    create<T extends HealthDepartmentCreateArgs>(args: SelectSubset<T, HealthDepartmentCreateArgs<ExtArgs>>): Prisma__HealthDepartmentClient<$Result.GetResult<Prisma.$HealthDepartmentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many HealthDepartments.
     * @param {HealthDepartmentCreateManyArgs} args - Arguments to create many HealthDepartments.
     * @example
     * // Create many HealthDepartments
     * const healthDepartment = await prisma.healthDepartment.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends HealthDepartmentCreateManyArgs>(args?: SelectSubset<T, HealthDepartmentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many HealthDepartments and returns the data saved in the database.
     * @param {HealthDepartmentCreateManyAndReturnArgs} args - Arguments to create many HealthDepartments.
     * @example
     * // Create many HealthDepartments
     * const healthDepartment = await prisma.healthDepartment.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many HealthDepartments and only return the `id`
     * const healthDepartmentWithIdOnly = await prisma.healthDepartment.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends HealthDepartmentCreateManyAndReturnArgs>(args?: SelectSubset<T, HealthDepartmentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HealthDepartmentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a HealthDepartment.
     * @param {HealthDepartmentDeleteArgs} args - Arguments to delete one HealthDepartment.
     * @example
     * // Delete one HealthDepartment
     * const HealthDepartment = await prisma.healthDepartment.delete({
     *   where: {
     *     // ... filter to delete one HealthDepartment
     *   }
     * })
     * 
     */
    delete<T extends HealthDepartmentDeleteArgs>(args: SelectSubset<T, HealthDepartmentDeleteArgs<ExtArgs>>): Prisma__HealthDepartmentClient<$Result.GetResult<Prisma.$HealthDepartmentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one HealthDepartment.
     * @param {HealthDepartmentUpdateArgs} args - Arguments to update one HealthDepartment.
     * @example
     * // Update one HealthDepartment
     * const healthDepartment = await prisma.healthDepartment.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends HealthDepartmentUpdateArgs>(args: SelectSubset<T, HealthDepartmentUpdateArgs<ExtArgs>>): Prisma__HealthDepartmentClient<$Result.GetResult<Prisma.$HealthDepartmentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more HealthDepartments.
     * @param {HealthDepartmentDeleteManyArgs} args - Arguments to filter HealthDepartments to delete.
     * @example
     * // Delete a few HealthDepartments
     * const { count } = await prisma.healthDepartment.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends HealthDepartmentDeleteManyArgs>(args?: SelectSubset<T, HealthDepartmentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more HealthDepartments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthDepartmentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many HealthDepartments
     * const healthDepartment = await prisma.healthDepartment.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends HealthDepartmentUpdateManyArgs>(args: SelectSubset<T, HealthDepartmentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more HealthDepartments and returns the data updated in the database.
     * @param {HealthDepartmentUpdateManyAndReturnArgs} args - Arguments to update many HealthDepartments.
     * @example
     * // Update many HealthDepartments
     * const healthDepartment = await prisma.healthDepartment.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more HealthDepartments and only return the `id`
     * const healthDepartmentWithIdOnly = await prisma.healthDepartment.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends HealthDepartmentUpdateManyAndReturnArgs>(args: SelectSubset<T, HealthDepartmentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HealthDepartmentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one HealthDepartment.
     * @param {HealthDepartmentUpsertArgs} args - Arguments to update or create a HealthDepartment.
     * @example
     * // Update or create a HealthDepartment
     * const healthDepartment = await prisma.healthDepartment.upsert({
     *   create: {
     *     // ... data to create a HealthDepartment
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the HealthDepartment we want to update
     *   }
     * })
     */
    upsert<T extends HealthDepartmentUpsertArgs>(args: SelectSubset<T, HealthDepartmentUpsertArgs<ExtArgs>>): Prisma__HealthDepartmentClient<$Result.GetResult<Prisma.$HealthDepartmentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of HealthDepartments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthDepartmentCountArgs} args - Arguments to filter HealthDepartments to count.
     * @example
     * // Count the number of HealthDepartments
     * const count = await prisma.healthDepartment.count({
     *   where: {
     *     // ... the filter for the HealthDepartments we want to count
     *   }
     * })
    **/
    count<T extends HealthDepartmentCountArgs>(
      args?: Subset<T, HealthDepartmentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], HealthDepartmentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a HealthDepartment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthDepartmentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends HealthDepartmentAggregateArgs>(args: Subset<T, HealthDepartmentAggregateArgs>): Prisma.PrismaPromise<GetHealthDepartmentAggregateType<T>>

    /**
     * Group by HealthDepartment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {HealthDepartmentGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends HealthDepartmentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: HealthDepartmentGroupByArgs['orderBy'] }
        : { orderBy?: HealthDepartmentGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, HealthDepartmentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetHealthDepartmentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the HealthDepartment model
   */
  readonly fields: HealthDepartmentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for HealthDepartment.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__HealthDepartmentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    address<T extends HealthDepartment$addressArgs<ExtArgs> = {}>(args?: Subset<T, HealthDepartment$addressArgs<ExtArgs>>): Prisma__AddressClient<$Result.GetResult<Prisma.$AddressPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    establishments<T extends HealthDepartment$establishmentsArgs<ExtArgs> = {}>(args?: Subset<T, HealthDepartment$establishmentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EstablishmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    employments<T extends HealthDepartment$employmentsArgs<ExtArgs> = {}>(args?: Subset<T, HealthDepartment$employmentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EmploymentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the HealthDepartment model
   */
  interface HealthDepartmentFieldRefs {
    readonly id: FieldRef<"HealthDepartment", 'String'>
    readonly name: FieldRef<"HealthDepartment", 'String'>
    readonly city: FieldRef<"HealthDepartment", 'String'>
    readonly state: FieldRef<"HealthDepartment", 'String'>
    readonly addressId: FieldRef<"HealthDepartment", 'String'>
  }
    

  // Custom InputTypes
  /**
   * HealthDepartment findUnique
   */
  export type HealthDepartmentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthDepartment
     */
    select?: HealthDepartmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthDepartment
     */
    omit?: HealthDepartmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthDepartmentInclude<ExtArgs> | null
    /**
     * Filter, which HealthDepartment to fetch.
     */
    where: HealthDepartmentWhereUniqueInput
  }

  /**
   * HealthDepartment findUniqueOrThrow
   */
  export type HealthDepartmentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthDepartment
     */
    select?: HealthDepartmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthDepartment
     */
    omit?: HealthDepartmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthDepartmentInclude<ExtArgs> | null
    /**
     * Filter, which HealthDepartment to fetch.
     */
    where: HealthDepartmentWhereUniqueInput
  }

  /**
   * HealthDepartment findFirst
   */
  export type HealthDepartmentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthDepartment
     */
    select?: HealthDepartmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthDepartment
     */
    omit?: HealthDepartmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthDepartmentInclude<ExtArgs> | null
    /**
     * Filter, which HealthDepartment to fetch.
     */
    where?: HealthDepartmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of HealthDepartments to fetch.
     */
    orderBy?: HealthDepartmentOrderByWithRelationInput | HealthDepartmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for HealthDepartments.
     */
    cursor?: HealthDepartmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` HealthDepartments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` HealthDepartments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of HealthDepartments.
     */
    distinct?: HealthDepartmentScalarFieldEnum | HealthDepartmentScalarFieldEnum[]
  }

  /**
   * HealthDepartment findFirstOrThrow
   */
  export type HealthDepartmentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthDepartment
     */
    select?: HealthDepartmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthDepartment
     */
    omit?: HealthDepartmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthDepartmentInclude<ExtArgs> | null
    /**
     * Filter, which HealthDepartment to fetch.
     */
    where?: HealthDepartmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of HealthDepartments to fetch.
     */
    orderBy?: HealthDepartmentOrderByWithRelationInput | HealthDepartmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for HealthDepartments.
     */
    cursor?: HealthDepartmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` HealthDepartments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` HealthDepartments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of HealthDepartments.
     */
    distinct?: HealthDepartmentScalarFieldEnum | HealthDepartmentScalarFieldEnum[]
  }

  /**
   * HealthDepartment findMany
   */
  export type HealthDepartmentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthDepartment
     */
    select?: HealthDepartmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthDepartment
     */
    omit?: HealthDepartmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthDepartmentInclude<ExtArgs> | null
    /**
     * Filter, which HealthDepartments to fetch.
     */
    where?: HealthDepartmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of HealthDepartments to fetch.
     */
    orderBy?: HealthDepartmentOrderByWithRelationInput | HealthDepartmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing HealthDepartments.
     */
    cursor?: HealthDepartmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` HealthDepartments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` HealthDepartments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of HealthDepartments.
     */
    distinct?: HealthDepartmentScalarFieldEnum | HealthDepartmentScalarFieldEnum[]
  }

  /**
   * HealthDepartment create
   */
  export type HealthDepartmentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthDepartment
     */
    select?: HealthDepartmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthDepartment
     */
    omit?: HealthDepartmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthDepartmentInclude<ExtArgs> | null
    /**
     * The data needed to create a HealthDepartment.
     */
    data: XOR<HealthDepartmentCreateInput, HealthDepartmentUncheckedCreateInput>
  }

  /**
   * HealthDepartment createMany
   */
  export type HealthDepartmentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many HealthDepartments.
     */
    data: HealthDepartmentCreateManyInput | HealthDepartmentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * HealthDepartment createManyAndReturn
   */
  export type HealthDepartmentCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthDepartment
     */
    select?: HealthDepartmentSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the HealthDepartment
     */
    omit?: HealthDepartmentOmit<ExtArgs> | null
    /**
     * The data used to create many HealthDepartments.
     */
    data: HealthDepartmentCreateManyInput | HealthDepartmentCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthDepartmentIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * HealthDepartment update
   */
  export type HealthDepartmentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthDepartment
     */
    select?: HealthDepartmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthDepartment
     */
    omit?: HealthDepartmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthDepartmentInclude<ExtArgs> | null
    /**
     * The data needed to update a HealthDepartment.
     */
    data: XOR<HealthDepartmentUpdateInput, HealthDepartmentUncheckedUpdateInput>
    /**
     * Choose, which HealthDepartment to update.
     */
    where: HealthDepartmentWhereUniqueInput
  }

  /**
   * HealthDepartment updateMany
   */
  export type HealthDepartmentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update HealthDepartments.
     */
    data: XOR<HealthDepartmentUpdateManyMutationInput, HealthDepartmentUncheckedUpdateManyInput>
    /**
     * Filter which HealthDepartments to update
     */
    where?: HealthDepartmentWhereInput
    /**
     * Limit how many HealthDepartments to update.
     */
    limit?: number
  }

  /**
   * HealthDepartment updateManyAndReturn
   */
  export type HealthDepartmentUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthDepartment
     */
    select?: HealthDepartmentSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the HealthDepartment
     */
    omit?: HealthDepartmentOmit<ExtArgs> | null
    /**
     * The data used to update HealthDepartments.
     */
    data: XOR<HealthDepartmentUpdateManyMutationInput, HealthDepartmentUncheckedUpdateManyInput>
    /**
     * Filter which HealthDepartments to update
     */
    where?: HealthDepartmentWhereInput
    /**
     * Limit how many HealthDepartments to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthDepartmentIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * HealthDepartment upsert
   */
  export type HealthDepartmentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthDepartment
     */
    select?: HealthDepartmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthDepartment
     */
    omit?: HealthDepartmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthDepartmentInclude<ExtArgs> | null
    /**
     * The filter to search for the HealthDepartment to update in case it exists.
     */
    where: HealthDepartmentWhereUniqueInput
    /**
     * In case the HealthDepartment found by the `where` argument doesn't exist, create a new HealthDepartment with this data.
     */
    create: XOR<HealthDepartmentCreateInput, HealthDepartmentUncheckedCreateInput>
    /**
     * In case the HealthDepartment was found with the provided `where` argument, update it with this data.
     */
    update: XOR<HealthDepartmentUpdateInput, HealthDepartmentUncheckedUpdateInput>
  }

  /**
   * HealthDepartment delete
   */
  export type HealthDepartmentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthDepartment
     */
    select?: HealthDepartmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthDepartment
     */
    omit?: HealthDepartmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthDepartmentInclude<ExtArgs> | null
    /**
     * Filter which HealthDepartment to delete.
     */
    where: HealthDepartmentWhereUniqueInput
  }

  /**
   * HealthDepartment deleteMany
   */
  export type HealthDepartmentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which HealthDepartments to delete
     */
    where?: HealthDepartmentWhereInput
    /**
     * Limit how many HealthDepartments to delete.
     */
    limit?: number
  }

  /**
   * HealthDepartment.address
   */
  export type HealthDepartment$addressArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Address
     */
    select?: AddressSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Address
     */
    omit?: AddressOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AddressInclude<ExtArgs> | null
    where?: AddressWhereInput
  }

  /**
   * HealthDepartment.establishments
   */
  export type HealthDepartment$establishmentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Establishment
     */
    select?: EstablishmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Establishment
     */
    omit?: EstablishmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EstablishmentInclude<ExtArgs> | null
    where?: EstablishmentWhereInput
    orderBy?: EstablishmentOrderByWithRelationInput | EstablishmentOrderByWithRelationInput[]
    cursor?: EstablishmentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: EstablishmentScalarFieldEnum | EstablishmentScalarFieldEnum[]
  }

  /**
   * HealthDepartment.employments
   */
  export type HealthDepartment$employmentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Employment
     */
    select?: EmploymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Employment
     */
    omit?: EmploymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmploymentInclude<ExtArgs> | null
    where?: EmploymentWhereInput
    orderBy?: EmploymentOrderByWithRelationInput | EmploymentOrderByWithRelationInput[]
    cursor?: EmploymentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: EmploymentScalarFieldEnum | EmploymentScalarFieldEnum[]
  }

  /**
   * HealthDepartment without action
   */
  export type HealthDepartmentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthDepartment
     */
    select?: HealthDepartmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthDepartment
     */
    omit?: HealthDepartmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthDepartmentInclude<ExtArgs> | null
  }


  /**
   * Model Establishment
   */

  export type AggregateEstablishment = {
    _count: EstablishmentCountAggregateOutputType | null
    _min: EstablishmentMinAggregateOutputType | null
    _max: EstablishmentMaxAggregateOutputType | null
  }

  export type EstablishmentMinAggregateOutputType = {
    id: string | null
    name: string | null
    healthDepartmentId: string | null
  }

  export type EstablishmentMaxAggregateOutputType = {
    id: string | null
    name: string | null
    healthDepartmentId: string | null
  }

  export type EstablishmentCountAggregateOutputType = {
    id: number
    name: number
    healthDepartmentId: number
    _all: number
  }


  export type EstablishmentMinAggregateInputType = {
    id?: true
    name?: true
    healthDepartmentId?: true
  }

  export type EstablishmentMaxAggregateInputType = {
    id?: true
    name?: true
    healthDepartmentId?: true
  }

  export type EstablishmentCountAggregateInputType = {
    id?: true
    name?: true
    healthDepartmentId?: true
    _all?: true
  }

  export type EstablishmentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Establishment to aggregate.
     */
    where?: EstablishmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Establishments to fetch.
     */
    orderBy?: EstablishmentOrderByWithRelationInput | EstablishmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: EstablishmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Establishments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Establishments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Establishments
    **/
    _count?: true | EstablishmentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: EstablishmentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: EstablishmentMaxAggregateInputType
  }

  export type GetEstablishmentAggregateType<T extends EstablishmentAggregateArgs> = {
        [P in keyof T & keyof AggregateEstablishment]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateEstablishment[P]>
      : GetScalarType<T[P], AggregateEstablishment[P]>
  }




  export type EstablishmentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: EstablishmentWhereInput
    orderBy?: EstablishmentOrderByWithAggregationInput | EstablishmentOrderByWithAggregationInput[]
    by: EstablishmentScalarFieldEnum[] | EstablishmentScalarFieldEnum
    having?: EstablishmentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: EstablishmentCountAggregateInputType | true
    _min?: EstablishmentMinAggregateInputType
    _max?: EstablishmentMaxAggregateInputType
  }

  export type EstablishmentGroupByOutputType = {
    id: string
    name: string
    healthDepartmentId: string | null
    _count: EstablishmentCountAggregateOutputType | null
    _min: EstablishmentMinAggregateOutputType | null
    _max: EstablishmentMaxAggregateOutputType | null
  }

  type GetEstablishmentGroupByPayload<T extends EstablishmentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<EstablishmentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof EstablishmentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], EstablishmentGroupByOutputType[P]>
            : GetScalarType<T[P], EstablishmentGroupByOutputType[P]>
        }
      >
    >


  export type EstablishmentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    healthDepartmentId?: boolean
    healthDepartment?: boolean | Establishment$healthDepartmentArgs<ExtArgs>
    procedures?: boolean | Establishment$proceduresArgs<ExtArgs>
    employments?: boolean | Establishment$employmentsArgs<ExtArgs>
    _count?: boolean | EstablishmentCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["establishment"]>

  export type EstablishmentSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    healthDepartmentId?: boolean
    healthDepartment?: boolean | Establishment$healthDepartmentArgs<ExtArgs>
  }, ExtArgs["result"]["establishment"]>

  export type EstablishmentSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    healthDepartmentId?: boolean
    healthDepartment?: boolean | Establishment$healthDepartmentArgs<ExtArgs>
  }, ExtArgs["result"]["establishment"]>

  export type EstablishmentSelectScalar = {
    id?: boolean
    name?: boolean
    healthDepartmentId?: boolean
  }

  export type EstablishmentOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "healthDepartmentId", ExtArgs["result"]["establishment"]>
  export type EstablishmentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    healthDepartment?: boolean | Establishment$healthDepartmentArgs<ExtArgs>
    procedures?: boolean | Establishment$proceduresArgs<ExtArgs>
    employments?: boolean | Establishment$employmentsArgs<ExtArgs>
    _count?: boolean | EstablishmentCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type EstablishmentIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    healthDepartment?: boolean | Establishment$healthDepartmentArgs<ExtArgs>
  }
  export type EstablishmentIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    healthDepartment?: boolean | Establishment$healthDepartmentArgs<ExtArgs>
  }

  export type $EstablishmentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Establishment"
    objects: {
      healthDepartment: Prisma.$HealthDepartmentPayload<ExtArgs> | null
      procedures: Prisma.$ProcedurePayload<ExtArgs>[]
      employments: Prisma.$EmploymentPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      healthDepartmentId: string | null
    }, ExtArgs["result"]["establishment"]>
    composites: {}
  }

  type EstablishmentGetPayload<S extends boolean | null | undefined | EstablishmentDefaultArgs> = $Result.GetResult<Prisma.$EstablishmentPayload, S>

  type EstablishmentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<EstablishmentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: EstablishmentCountAggregateInputType | true
    }

  export interface EstablishmentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Establishment'], meta: { name: 'Establishment' } }
    /**
     * Find zero or one Establishment that matches the filter.
     * @param {EstablishmentFindUniqueArgs} args - Arguments to find a Establishment
     * @example
     * // Get one Establishment
     * const establishment = await prisma.establishment.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends EstablishmentFindUniqueArgs>(args: SelectSubset<T, EstablishmentFindUniqueArgs<ExtArgs>>): Prisma__EstablishmentClient<$Result.GetResult<Prisma.$EstablishmentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Establishment that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {EstablishmentFindUniqueOrThrowArgs} args - Arguments to find a Establishment
     * @example
     * // Get one Establishment
     * const establishment = await prisma.establishment.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends EstablishmentFindUniqueOrThrowArgs>(args: SelectSubset<T, EstablishmentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__EstablishmentClient<$Result.GetResult<Prisma.$EstablishmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Establishment that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EstablishmentFindFirstArgs} args - Arguments to find a Establishment
     * @example
     * // Get one Establishment
     * const establishment = await prisma.establishment.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends EstablishmentFindFirstArgs>(args?: SelectSubset<T, EstablishmentFindFirstArgs<ExtArgs>>): Prisma__EstablishmentClient<$Result.GetResult<Prisma.$EstablishmentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Establishment that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EstablishmentFindFirstOrThrowArgs} args - Arguments to find a Establishment
     * @example
     * // Get one Establishment
     * const establishment = await prisma.establishment.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends EstablishmentFindFirstOrThrowArgs>(args?: SelectSubset<T, EstablishmentFindFirstOrThrowArgs<ExtArgs>>): Prisma__EstablishmentClient<$Result.GetResult<Prisma.$EstablishmentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Establishments that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EstablishmentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Establishments
     * const establishments = await prisma.establishment.findMany()
     * 
     * // Get first 10 Establishments
     * const establishments = await prisma.establishment.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const establishmentWithIdOnly = await prisma.establishment.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends EstablishmentFindManyArgs>(args?: SelectSubset<T, EstablishmentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EstablishmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Establishment.
     * @param {EstablishmentCreateArgs} args - Arguments to create a Establishment.
     * @example
     * // Create one Establishment
     * const Establishment = await prisma.establishment.create({
     *   data: {
     *     // ... data to create a Establishment
     *   }
     * })
     * 
     */
    create<T extends EstablishmentCreateArgs>(args: SelectSubset<T, EstablishmentCreateArgs<ExtArgs>>): Prisma__EstablishmentClient<$Result.GetResult<Prisma.$EstablishmentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Establishments.
     * @param {EstablishmentCreateManyArgs} args - Arguments to create many Establishments.
     * @example
     * // Create many Establishments
     * const establishment = await prisma.establishment.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends EstablishmentCreateManyArgs>(args?: SelectSubset<T, EstablishmentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Establishments and returns the data saved in the database.
     * @param {EstablishmentCreateManyAndReturnArgs} args - Arguments to create many Establishments.
     * @example
     * // Create many Establishments
     * const establishment = await prisma.establishment.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Establishments and only return the `id`
     * const establishmentWithIdOnly = await prisma.establishment.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends EstablishmentCreateManyAndReturnArgs>(args?: SelectSubset<T, EstablishmentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EstablishmentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Establishment.
     * @param {EstablishmentDeleteArgs} args - Arguments to delete one Establishment.
     * @example
     * // Delete one Establishment
     * const Establishment = await prisma.establishment.delete({
     *   where: {
     *     // ... filter to delete one Establishment
     *   }
     * })
     * 
     */
    delete<T extends EstablishmentDeleteArgs>(args: SelectSubset<T, EstablishmentDeleteArgs<ExtArgs>>): Prisma__EstablishmentClient<$Result.GetResult<Prisma.$EstablishmentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Establishment.
     * @param {EstablishmentUpdateArgs} args - Arguments to update one Establishment.
     * @example
     * // Update one Establishment
     * const establishment = await prisma.establishment.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends EstablishmentUpdateArgs>(args: SelectSubset<T, EstablishmentUpdateArgs<ExtArgs>>): Prisma__EstablishmentClient<$Result.GetResult<Prisma.$EstablishmentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Establishments.
     * @param {EstablishmentDeleteManyArgs} args - Arguments to filter Establishments to delete.
     * @example
     * // Delete a few Establishments
     * const { count } = await prisma.establishment.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends EstablishmentDeleteManyArgs>(args?: SelectSubset<T, EstablishmentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Establishments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EstablishmentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Establishments
     * const establishment = await prisma.establishment.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends EstablishmentUpdateManyArgs>(args: SelectSubset<T, EstablishmentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Establishments and returns the data updated in the database.
     * @param {EstablishmentUpdateManyAndReturnArgs} args - Arguments to update many Establishments.
     * @example
     * // Update many Establishments
     * const establishment = await prisma.establishment.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Establishments and only return the `id`
     * const establishmentWithIdOnly = await prisma.establishment.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends EstablishmentUpdateManyAndReturnArgs>(args: SelectSubset<T, EstablishmentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EstablishmentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Establishment.
     * @param {EstablishmentUpsertArgs} args - Arguments to update or create a Establishment.
     * @example
     * // Update or create a Establishment
     * const establishment = await prisma.establishment.upsert({
     *   create: {
     *     // ... data to create a Establishment
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Establishment we want to update
     *   }
     * })
     */
    upsert<T extends EstablishmentUpsertArgs>(args: SelectSubset<T, EstablishmentUpsertArgs<ExtArgs>>): Prisma__EstablishmentClient<$Result.GetResult<Prisma.$EstablishmentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Establishments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EstablishmentCountArgs} args - Arguments to filter Establishments to count.
     * @example
     * // Count the number of Establishments
     * const count = await prisma.establishment.count({
     *   where: {
     *     // ... the filter for the Establishments we want to count
     *   }
     * })
    **/
    count<T extends EstablishmentCountArgs>(
      args?: Subset<T, EstablishmentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], EstablishmentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Establishment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EstablishmentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends EstablishmentAggregateArgs>(args: Subset<T, EstablishmentAggregateArgs>): Prisma.PrismaPromise<GetEstablishmentAggregateType<T>>

    /**
     * Group by Establishment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EstablishmentGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends EstablishmentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: EstablishmentGroupByArgs['orderBy'] }
        : { orderBy?: EstablishmentGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, EstablishmentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEstablishmentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Establishment model
   */
  readonly fields: EstablishmentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Establishment.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__EstablishmentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    healthDepartment<T extends Establishment$healthDepartmentArgs<ExtArgs> = {}>(args?: Subset<T, Establishment$healthDepartmentArgs<ExtArgs>>): Prisma__HealthDepartmentClient<$Result.GetResult<Prisma.$HealthDepartmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    procedures<T extends Establishment$proceduresArgs<ExtArgs> = {}>(args?: Subset<T, Establishment$proceduresArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProcedurePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    employments<T extends Establishment$employmentsArgs<ExtArgs> = {}>(args?: Subset<T, Establishment$employmentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EmploymentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Establishment model
   */
  interface EstablishmentFieldRefs {
    readonly id: FieldRef<"Establishment", 'String'>
    readonly name: FieldRef<"Establishment", 'String'>
    readonly healthDepartmentId: FieldRef<"Establishment", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Establishment findUnique
   */
  export type EstablishmentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Establishment
     */
    select?: EstablishmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Establishment
     */
    omit?: EstablishmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EstablishmentInclude<ExtArgs> | null
    /**
     * Filter, which Establishment to fetch.
     */
    where: EstablishmentWhereUniqueInput
  }

  /**
   * Establishment findUniqueOrThrow
   */
  export type EstablishmentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Establishment
     */
    select?: EstablishmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Establishment
     */
    omit?: EstablishmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EstablishmentInclude<ExtArgs> | null
    /**
     * Filter, which Establishment to fetch.
     */
    where: EstablishmentWhereUniqueInput
  }

  /**
   * Establishment findFirst
   */
  export type EstablishmentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Establishment
     */
    select?: EstablishmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Establishment
     */
    omit?: EstablishmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EstablishmentInclude<ExtArgs> | null
    /**
     * Filter, which Establishment to fetch.
     */
    where?: EstablishmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Establishments to fetch.
     */
    orderBy?: EstablishmentOrderByWithRelationInput | EstablishmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Establishments.
     */
    cursor?: EstablishmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Establishments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Establishments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Establishments.
     */
    distinct?: EstablishmentScalarFieldEnum | EstablishmentScalarFieldEnum[]
  }

  /**
   * Establishment findFirstOrThrow
   */
  export type EstablishmentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Establishment
     */
    select?: EstablishmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Establishment
     */
    omit?: EstablishmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EstablishmentInclude<ExtArgs> | null
    /**
     * Filter, which Establishment to fetch.
     */
    where?: EstablishmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Establishments to fetch.
     */
    orderBy?: EstablishmentOrderByWithRelationInput | EstablishmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Establishments.
     */
    cursor?: EstablishmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Establishments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Establishments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Establishments.
     */
    distinct?: EstablishmentScalarFieldEnum | EstablishmentScalarFieldEnum[]
  }

  /**
   * Establishment findMany
   */
  export type EstablishmentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Establishment
     */
    select?: EstablishmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Establishment
     */
    omit?: EstablishmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EstablishmentInclude<ExtArgs> | null
    /**
     * Filter, which Establishments to fetch.
     */
    where?: EstablishmentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Establishments to fetch.
     */
    orderBy?: EstablishmentOrderByWithRelationInput | EstablishmentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Establishments.
     */
    cursor?: EstablishmentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Establishments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Establishments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Establishments.
     */
    distinct?: EstablishmentScalarFieldEnum | EstablishmentScalarFieldEnum[]
  }

  /**
   * Establishment create
   */
  export type EstablishmentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Establishment
     */
    select?: EstablishmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Establishment
     */
    omit?: EstablishmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EstablishmentInclude<ExtArgs> | null
    /**
     * The data needed to create a Establishment.
     */
    data: XOR<EstablishmentCreateInput, EstablishmentUncheckedCreateInput>
  }

  /**
   * Establishment createMany
   */
  export type EstablishmentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Establishments.
     */
    data: EstablishmentCreateManyInput | EstablishmentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Establishment createManyAndReturn
   */
  export type EstablishmentCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Establishment
     */
    select?: EstablishmentSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Establishment
     */
    omit?: EstablishmentOmit<ExtArgs> | null
    /**
     * The data used to create many Establishments.
     */
    data: EstablishmentCreateManyInput | EstablishmentCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EstablishmentIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Establishment update
   */
  export type EstablishmentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Establishment
     */
    select?: EstablishmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Establishment
     */
    omit?: EstablishmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EstablishmentInclude<ExtArgs> | null
    /**
     * The data needed to update a Establishment.
     */
    data: XOR<EstablishmentUpdateInput, EstablishmentUncheckedUpdateInput>
    /**
     * Choose, which Establishment to update.
     */
    where: EstablishmentWhereUniqueInput
  }

  /**
   * Establishment updateMany
   */
  export type EstablishmentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Establishments.
     */
    data: XOR<EstablishmentUpdateManyMutationInput, EstablishmentUncheckedUpdateManyInput>
    /**
     * Filter which Establishments to update
     */
    where?: EstablishmentWhereInput
    /**
     * Limit how many Establishments to update.
     */
    limit?: number
  }

  /**
   * Establishment updateManyAndReturn
   */
  export type EstablishmentUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Establishment
     */
    select?: EstablishmentSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Establishment
     */
    omit?: EstablishmentOmit<ExtArgs> | null
    /**
     * The data used to update Establishments.
     */
    data: XOR<EstablishmentUpdateManyMutationInput, EstablishmentUncheckedUpdateManyInput>
    /**
     * Filter which Establishments to update
     */
    where?: EstablishmentWhereInput
    /**
     * Limit how many Establishments to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EstablishmentIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Establishment upsert
   */
  export type EstablishmentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Establishment
     */
    select?: EstablishmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Establishment
     */
    omit?: EstablishmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EstablishmentInclude<ExtArgs> | null
    /**
     * The filter to search for the Establishment to update in case it exists.
     */
    where: EstablishmentWhereUniqueInput
    /**
     * In case the Establishment found by the `where` argument doesn't exist, create a new Establishment with this data.
     */
    create: XOR<EstablishmentCreateInput, EstablishmentUncheckedCreateInput>
    /**
     * In case the Establishment was found with the provided `where` argument, update it with this data.
     */
    update: XOR<EstablishmentUpdateInput, EstablishmentUncheckedUpdateInput>
  }

  /**
   * Establishment delete
   */
  export type EstablishmentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Establishment
     */
    select?: EstablishmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Establishment
     */
    omit?: EstablishmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EstablishmentInclude<ExtArgs> | null
    /**
     * Filter which Establishment to delete.
     */
    where: EstablishmentWhereUniqueInput
  }

  /**
   * Establishment deleteMany
   */
  export type EstablishmentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Establishments to delete
     */
    where?: EstablishmentWhereInput
    /**
     * Limit how many Establishments to delete.
     */
    limit?: number
  }

  /**
   * Establishment.healthDepartment
   */
  export type Establishment$healthDepartmentArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthDepartment
     */
    select?: HealthDepartmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthDepartment
     */
    omit?: HealthDepartmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthDepartmentInclude<ExtArgs> | null
    where?: HealthDepartmentWhereInput
  }

  /**
   * Establishment.procedures
   */
  export type Establishment$proceduresArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Procedure
     */
    select?: ProcedureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Procedure
     */
    omit?: ProcedureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProcedureInclude<ExtArgs> | null
    where?: ProcedureWhereInput
    orderBy?: ProcedureOrderByWithRelationInput | ProcedureOrderByWithRelationInput[]
    cursor?: ProcedureWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProcedureScalarFieldEnum | ProcedureScalarFieldEnum[]
  }

  /**
   * Establishment.employments
   */
  export type Establishment$employmentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Employment
     */
    select?: EmploymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Employment
     */
    omit?: EmploymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmploymentInclude<ExtArgs> | null
    where?: EmploymentWhereInput
    orderBy?: EmploymentOrderByWithRelationInput | EmploymentOrderByWithRelationInput[]
    cursor?: EmploymentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: EmploymentScalarFieldEnum | EmploymentScalarFieldEnum[]
  }

  /**
   * Establishment without action
   */
  export type EstablishmentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Establishment
     */
    select?: EstablishmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Establishment
     */
    omit?: EstablishmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EstablishmentInclude<ExtArgs> | null
  }


  /**
   * Model Address
   */

  export type AggregateAddress = {
    _count: AddressCountAggregateOutputType | null
    _min: AddressMinAggregateOutputType | null
    _max: AddressMaxAggregateOutputType | null
  }

  export type AddressMinAggregateOutputType = {
    id: string | null
    street: string | null
    city: string | null
    state: string | null
    zipCode: string | null
    neighborhood: string | null
  }

  export type AddressMaxAggregateOutputType = {
    id: string | null
    street: string | null
    city: string | null
    state: string | null
    zipCode: string | null
    neighborhood: string | null
  }

  export type AddressCountAggregateOutputType = {
    id: number
    street: number
    city: number
    state: number
    zipCode: number
    neighborhood: number
    _all: number
  }


  export type AddressMinAggregateInputType = {
    id?: true
    street?: true
    city?: true
    state?: true
    zipCode?: true
    neighborhood?: true
  }

  export type AddressMaxAggregateInputType = {
    id?: true
    street?: true
    city?: true
    state?: true
    zipCode?: true
    neighborhood?: true
  }

  export type AddressCountAggregateInputType = {
    id?: true
    street?: true
    city?: true
    state?: true
    zipCode?: true
    neighborhood?: true
    _all?: true
  }

  export type AddressAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Address to aggregate.
     */
    where?: AddressWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Addresses to fetch.
     */
    orderBy?: AddressOrderByWithRelationInput | AddressOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AddressWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Addresses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Addresses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Addresses
    **/
    _count?: true | AddressCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AddressMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AddressMaxAggregateInputType
  }

  export type GetAddressAggregateType<T extends AddressAggregateArgs> = {
        [P in keyof T & keyof AggregateAddress]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAddress[P]>
      : GetScalarType<T[P], AggregateAddress[P]>
  }




  export type AddressGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AddressWhereInput
    orderBy?: AddressOrderByWithAggregationInput | AddressOrderByWithAggregationInput[]
    by: AddressScalarFieldEnum[] | AddressScalarFieldEnum
    having?: AddressScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AddressCountAggregateInputType | true
    _min?: AddressMinAggregateInputType
    _max?: AddressMaxAggregateInputType
  }

  export type AddressGroupByOutputType = {
    id: string
    street: string
    city: string
    state: string
    zipCode: string
    neighborhood: string
    _count: AddressCountAggregateOutputType | null
    _min: AddressMinAggregateOutputType | null
    _max: AddressMaxAggregateOutputType | null
  }

  type GetAddressGroupByPayload<T extends AddressGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AddressGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AddressGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AddressGroupByOutputType[P]>
            : GetScalarType<T[P], AddressGroupByOutputType[P]>
        }
      >
    >


  export type AddressSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    street?: boolean
    city?: boolean
    state?: boolean
    zipCode?: boolean
    neighborhood?: boolean
    users?: boolean | Address$usersArgs<ExtArgs>
    healthDepartments?: boolean | Address$healthDepartmentsArgs<ExtArgs>
    _count?: boolean | AddressCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["address"]>

  export type AddressSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    street?: boolean
    city?: boolean
    state?: boolean
    zipCode?: boolean
    neighborhood?: boolean
  }, ExtArgs["result"]["address"]>

  export type AddressSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    street?: boolean
    city?: boolean
    state?: boolean
    zipCode?: boolean
    neighborhood?: boolean
  }, ExtArgs["result"]["address"]>

  export type AddressSelectScalar = {
    id?: boolean
    street?: boolean
    city?: boolean
    state?: boolean
    zipCode?: boolean
    neighborhood?: boolean
  }

  export type AddressOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "street" | "city" | "state" | "zipCode" | "neighborhood", ExtArgs["result"]["address"]>
  export type AddressInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    users?: boolean | Address$usersArgs<ExtArgs>
    healthDepartments?: boolean | Address$healthDepartmentsArgs<ExtArgs>
    _count?: boolean | AddressCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type AddressIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type AddressIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $AddressPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Address"
    objects: {
      users: Prisma.$UserPayload<ExtArgs>[]
      healthDepartments: Prisma.$HealthDepartmentPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      street: string
      city: string
      state: string
      zipCode: string
      neighborhood: string
    }, ExtArgs["result"]["address"]>
    composites: {}
  }

  type AddressGetPayload<S extends boolean | null | undefined | AddressDefaultArgs> = $Result.GetResult<Prisma.$AddressPayload, S>

  type AddressCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AddressFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AddressCountAggregateInputType | true
    }

  export interface AddressDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Address'], meta: { name: 'Address' } }
    /**
     * Find zero or one Address that matches the filter.
     * @param {AddressFindUniqueArgs} args - Arguments to find a Address
     * @example
     * // Get one Address
     * const address = await prisma.address.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AddressFindUniqueArgs>(args: SelectSubset<T, AddressFindUniqueArgs<ExtArgs>>): Prisma__AddressClient<$Result.GetResult<Prisma.$AddressPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Address that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AddressFindUniqueOrThrowArgs} args - Arguments to find a Address
     * @example
     * // Get one Address
     * const address = await prisma.address.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AddressFindUniqueOrThrowArgs>(args: SelectSubset<T, AddressFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AddressClient<$Result.GetResult<Prisma.$AddressPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Address that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AddressFindFirstArgs} args - Arguments to find a Address
     * @example
     * // Get one Address
     * const address = await prisma.address.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AddressFindFirstArgs>(args?: SelectSubset<T, AddressFindFirstArgs<ExtArgs>>): Prisma__AddressClient<$Result.GetResult<Prisma.$AddressPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Address that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AddressFindFirstOrThrowArgs} args - Arguments to find a Address
     * @example
     * // Get one Address
     * const address = await prisma.address.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AddressFindFirstOrThrowArgs>(args?: SelectSubset<T, AddressFindFirstOrThrowArgs<ExtArgs>>): Prisma__AddressClient<$Result.GetResult<Prisma.$AddressPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Addresses that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AddressFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Addresses
     * const addresses = await prisma.address.findMany()
     * 
     * // Get first 10 Addresses
     * const addresses = await prisma.address.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const addressWithIdOnly = await prisma.address.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AddressFindManyArgs>(args?: SelectSubset<T, AddressFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AddressPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Address.
     * @param {AddressCreateArgs} args - Arguments to create a Address.
     * @example
     * // Create one Address
     * const Address = await prisma.address.create({
     *   data: {
     *     // ... data to create a Address
     *   }
     * })
     * 
     */
    create<T extends AddressCreateArgs>(args: SelectSubset<T, AddressCreateArgs<ExtArgs>>): Prisma__AddressClient<$Result.GetResult<Prisma.$AddressPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Addresses.
     * @param {AddressCreateManyArgs} args - Arguments to create many Addresses.
     * @example
     * // Create many Addresses
     * const address = await prisma.address.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AddressCreateManyArgs>(args?: SelectSubset<T, AddressCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Addresses and returns the data saved in the database.
     * @param {AddressCreateManyAndReturnArgs} args - Arguments to create many Addresses.
     * @example
     * // Create many Addresses
     * const address = await prisma.address.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Addresses and only return the `id`
     * const addressWithIdOnly = await prisma.address.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AddressCreateManyAndReturnArgs>(args?: SelectSubset<T, AddressCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AddressPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Address.
     * @param {AddressDeleteArgs} args - Arguments to delete one Address.
     * @example
     * // Delete one Address
     * const Address = await prisma.address.delete({
     *   where: {
     *     // ... filter to delete one Address
     *   }
     * })
     * 
     */
    delete<T extends AddressDeleteArgs>(args: SelectSubset<T, AddressDeleteArgs<ExtArgs>>): Prisma__AddressClient<$Result.GetResult<Prisma.$AddressPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Address.
     * @param {AddressUpdateArgs} args - Arguments to update one Address.
     * @example
     * // Update one Address
     * const address = await prisma.address.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AddressUpdateArgs>(args: SelectSubset<T, AddressUpdateArgs<ExtArgs>>): Prisma__AddressClient<$Result.GetResult<Prisma.$AddressPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Addresses.
     * @param {AddressDeleteManyArgs} args - Arguments to filter Addresses to delete.
     * @example
     * // Delete a few Addresses
     * const { count } = await prisma.address.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AddressDeleteManyArgs>(args?: SelectSubset<T, AddressDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Addresses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AddressUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Addresses
     * const address = await prisma.address.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AddressUpdateManyArgs>(args: SelectSubset<T, AddressUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Addresses and returns the data updated in the database.
     * @param {AddressUpdateManyAndReturnArgs} args - Arguments to update many Addresses.
     * @example
     * // Update many Addresses
     * const address = await prisma.address.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Addresses and only return the `id`
     * const addressWithIdOnly = await prisma.address.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AddressUpdateManyAndReturnArgs>(args: SelectSubset<T, AddressUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AddressPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Address.
     * @param {AddressUpsertArgs} args - Arguments to update or create a Address.
     * @example
     * // Update or create a Address
     * const address = await prisma.address.upsert({
     *   create: {
     *     // ... data to create a Address
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Address we want to update
     *   }
     * })
     */
    upsert<T extends AddressUpsertArgs>(args: SelectSubset<T, AddressUpsertArgs<ExtArgs>>): Prisma__AddressClient<$Result.GetResult<Prisma.$AddressPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Addresses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AddressCountArgs} args - Arguments to filter Addresses to count.
     * @example
     * // Count the number of Addresses
     * const count = await prisma.address.count({
     *   where: {
     *     // ... the filter for the Addresses we want to count
     *   }
     * })
    **/
    count<T extends AddressCountArgs>(
      args?: Subset<T, AddressCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AddressCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Address.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AddressAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AddressAggregateArgs>(args: Subset<T, AddressAggregateArgs>): Prisma.PrismaPromise<GetAddressAggregateType<T>>

    /**
     * Group by Address.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AddressGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AddressGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AddressGroupByArgs['orderBy'] }
        : { orderBy?: AddressGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AddressGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAddressGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Address model
   */
  readonly fields: AddressFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Address.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AddressClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    users<T extends Address$usersArgs<ExtArgs> = {}>(args?: Subset<T, Address$usersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    healthDepartments<T extends Address$healthDepartmentsArgs<ExtArgs> = {}>(args?: Subset<T, Address$healthDepartmentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$HealthDepartmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Address model
   */
  interface AddressFieldRefs {
    readonly id: FieldRef<"Address", 'String'>
    readonly street: FieldRef<"Address", 'String'>
    readonly city: FieldRef<"Address", 'String'>
    readonly state: FieldRef<"Address", 'String'>
    readonly zipCode: FieldRef<"Address", 'String'>
    readonly neighborhood: FieldRef<"Address", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Address findUnique
   */
  export type AddressFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Address
     */
    select?: AddressSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Address
     */
    omit?: AddressOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AddressInclude<ExtArgs> | null
    /**
     * Filter, which Address to fetch.
     */
    where: AddressWhereUniqueInput
  }

  /**
   * Address findUniqueOrThrow
   */
  export type AddressFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Address
     */
    select?: AddressSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Address
     */
    omit?: AddressOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AddressInclude<ExtArgs> | null
    /**
     * Filter, which Address to fetch.
     */
    where: AddressWhereUniqueInput
  }

  /**
   * Address findFirst
   */
  export type AddressFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Address
     */
    select?: AddressSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Address
     */
    omit?: AddressOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AddressInclude<ExtArgs> | null
    /**
     * Filter, which Address to fetch.
     */
    where?: AddressWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Addresses to fetch.
     */
    orderBy?: AddressOrderByWithRelationInput | AddressOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Addresses.
     */
    cursor?: AddressWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Addresses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Addresses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Addresses.
     */
    distinct?: AddressScalarFieldEnum | AddressScalarFieldEnum[]
  }

  /**
   * Address findFirstOrThrow
   */
  export type AddressFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Address
     */
    select?: AddressSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Address
     */
    omit?: AddressOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AddressInclude<ExtArgs> | null
    /**
     * Filter, which Address to fetch.
     */
    where?: AddressWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Addresses to fetch.
     */
    orderBy?: AddressOrderByWithRelationInput | AddressOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Addresses.
     */
    cursor?: AddressWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Addresses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Addresses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Addresses.
     */
    distinct?: AddressScalarFieldEnum | AddressScalarFieldEnum[]
  }

  /**
   * Address findMany
   */
  export type AddressFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Address
     */
    select?: AddressSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Address
     */
    omit?: AddressOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AddressInclude<ExtArgs> | null
    /**
     * Filter, which Addresses to fetch.
     */
    where?: AddressWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Addresses to fetch.
     */
    orderBy?: AddressOrderByWithRelationInput | AddressOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Addresses.
     */
    cursor?: AddressWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Addresses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Addresses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Addresses.
     */
    distinct?: AddressScalarFieldEnum | AddressScalarFieldEnum[]
  }

  /**
   * Address create
   */
  export type AddressCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Address
     */
    select?: AddressSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Address
     */
    omit?: AddressOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AddressInclude<ExtArgs> | null
    /**
     * The data needed to create a Address.
     */
    data: XOR<AddressCreateInput, AddressUncheckedCreateInput>
  }

  /**
   * Address createMany
   */
  export type AddressCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Addresses.
     */
    data: AddressCreateManyInput | AddressCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Address createManyAndReturn
   */
  export type AddressCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Address
     */
    select?: AddressSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Address
     */
    omit?: AddressOmit<ExtArgs> | null
    /**
     * The data used to create many Addresses.
     */
    data: AddressCreateManyInput | AddressCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Address update
   */
  export type AddressUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Address
     */
    select?: AddressSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Address
     */
    omit?: AddressOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AddressInclude<ExtArgs> | null
    /**
     * The data needed to update a Address.
     */
    data: XOR<AddressUpdateInput, AddressUncheckedUpdateInput>
    /**
     * Choose, which Address to update.
     */
    where: AddressWhereUniqueInput
  }

  /**
   * Address updateMany
   */
  export type AddressUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Addresses.
     */
    data: XOR<AddressUpdateManyMutationInput, AddressUncheckedUpdateManyInput>
    /**
     * Filter which Addresses to update
     */
    where?: AddressWhereInput
    /**
     * Limit how many Addresses to update.
     */
    limit?: number
  }

  /**
   * Address updateManyAndReturn
   */
  export type AddressUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Address
     */
    select?: AddressSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Address
     */
    omit?: AddressOmit<ExtArgs> | null
    /**
     * The data used to update Addresses.
     */
    data: XOR<AddressUpdateManyMutationInput, AddressUncheckedUpdateManyInput>
    /**
     * Filter which Addresses to update
     */
    where?: AddressWhereInput
    /**
     * Limit how many Addresses to update.
     */
    limit?: number
  }

  /**
   * Address upsert
   */
  export type AddressUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Address
     */
    select?: AddressSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Address
     */
    omit?: AddressOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AddressInclude<ExtArgs> | null
    /**
     * The filter to search for the Address to update in case it exists.
     */
    where: AddressWhereUniqueInput
    /**
     * In case the Address found by the `where` argument doesn't exist, create a new Address with this data.
     */
    create: XOR<AddressCreateInput, AddressUncheckedCreateInput>
    /**
     * In case the Address was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AddressUpdateInput, AddressUncheckedUpdateInput>
  }

  /**
   * Address delete
   */
  export type AddressDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Address
     */
    select?: AddressSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Address
     */
    omit?: AddressOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AddressInclude<ExtArgs> | null
    /**
     * Filter which Address to delete.
     */
    where: AddressWhereUniqueInput
  }

  /**
   * Address deleteMany
   */
  export type AddressDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Addresses to delete
     */
    where?: AddressWhereInput
    /**
     * Limit how many Addresses to delete.
     */
    limit?: number
  }

  /**
   * Address.users
   */
  export type Address$usersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    where?: UserWhereInput
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    cursor?: UserWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * Address.healthDepartments
   */
  export type Address$healthDepartmentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthDepartment
     */
    select?: HealthDepartmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthDepartment
     */
    omit?: HealthDepartmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthDepartmentInclude<ExtArgs> | null
    where?: HealthDepartmentWhereInput
    orderBy?: HealthDepartmentOrderByWithRelationInput | HealthDepartmentOrderByWithRelationInput[]
    cursor?: HealthDepartmentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: HealthDepartmentScalarFieldEnum | HealthDepartmentScalarFieldEnum[]
  }

  /**
   * Address without action
   */
  export type AddressDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Address
     */
    select?: AddressSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Address
     */
    omit?: AddressOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AddressInclude<ExtArgs> | null
  }


  /**
   * Model Employment
   */

  export type AggregateEmployment = {
    _count: EmploymentCountAggregateOutputType | null
    _min: EmploymentMinAggregateOutputType | null
    _max: EmploymentMaxAggregateOutputType | null
  }

  export type EmploymentMinAggregateOutputType = {
    id: string | null
    userCpf: string | null
    type: $Enums.EmploymentType | null
    establishmentId: string | null
    healthDepartmentId: string | null
    role: string | null
    hiredAt: Date | null
    firedAt: Date | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type EmploymentMaxAggregateOutputType = {
    id: string | null
    userCpf: string | null
    type: $Enums.EmploymentType | null
    establishmentId: string | null
    healthDepartmentId: string | null
    role: string | null
    hiredAt: Date | null
    firedAt: Date | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type EmploymentCountAggregateOutputType = {
    id: number
    userCpf: number
    type: number
    establishmentId: number
    healthDepartmentId: number
    role: number
    hiredAt: number
    firedAt: number
    isActive: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type EmploymentMinAggregateInputType = {
    id?: true
    userCpf?: true
    type?: true
    establishmentId?: true
    healthDepartmentId?: true
    role?: true
    hiredAt?: true
    firedAt?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type EmploymentMaxAggregateInputType = {
    id?: true
    userCpf?: true
    type?: true
    establishmentId?: true
    healthDepartmentId?: true
    role?: true
    hiredAt?: true
    firedAt?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type EmploymentCountAggregateInputType = {
    id?: true
    userCpf?: true
    type?: true
    establishmentId?: true
    healthDepartmentId?: true
    role?: true
    hiredAt?: true
    firedAt?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type EmploymentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Employment to aggregate.
     */
    where?: EmploymentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Employments to fetch.
     */
    orderBy?: EmploymentOrderByWithRelationInput | EmploymentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: EmploymentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Employments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Employments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Employments
    **/
    _count?: true | EmploymentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: EmploymentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: EmploymentMaxAggregateInputType
  }

  export type GetEmploymentAggregateType<T extends EmploymentAggregateArgs> = {
        [P in keyof T & keyof AggregateEmployment]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateEmployment[P]>
      : GetScalarType<T[P], AggregateEmployment[P]>
  }




  export type EmploymentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: EmploymentWhereInput
    orderBy?: EmploymentOrderByWithAggregationInput | EmploymentOrderByWithAggregationInput[]
    by: EmploymentScalarFieldEnum[] | EmploymentScalarFieldEnum
    having?: EmploymentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: EmploymentCountAggregateInputType | true
    _min?: EmploymentMinAggregateInputType
    _max?: EmploymentMaxAggregateInputType
  }

  export type EmploymentGroupByOutputType = {
    id: string
    userCpf: string
    type: $Enums.EmploymentType
    establishmentId: string | null
    healthDepartmentId: string | null
    role: string
    hiredAt: Date
    firedAt: Date | null
    isActive: boolean
    createdAt: Date
    updatedAt: Date
    _count: EmploymentCountAggregateOutputType | null
    _min: EmploymentMinAggregateOutputType | null
    _max: EmploymentMaxAggregateOutputType | null
  }

  type GetEmploymentGroupByPayload<T extends EmploymentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<EmploymentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof EmploymentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], EmploymentGroupByOutputType[P]>
            : GetScalarType<T[P], EmploymentGroupByOutputType[P]>
        }
      >
    >


  export type EmploymentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userCpf?: boolean
    type?: boolean
    establishmentId?: boolean
    healthDepartmentId?: boolean
    role?: boolean
    hiredAt?: boolean
    firedAt?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    establishment?: boolean | Employment$establishmentArgs<ExtArgs>
    healthDepartment?: boolean | Employment$healthDepartmentArgs<ExtArgs>
  }, ExtArgs["result"]["employment"]>

  export type EmploymentSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userCpf?: boolean
    type?: boolean
    establishmentId?: boolean
    healthDepartmentId?: boolean
    role?: boolean
    hiredAt?: boolean
    firedAt?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    establishment?: boolean | Employment$establishmentArgs<ExtArgs>
    healthDepartment?: boolean | Employment$healthDepartmentArgs<ExtArgs>
  }, ExtArgs["result"]["employment"]>

  export type EmploymentSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userCpf?: boolean
    type?: boolean
    establishmentId?: boolean
    healthDepartmentId?: boolean
    role?: boolean
    hiredAt?: boolean
    firedAt?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    establishment?: boolean | Employment$establishmentArgs<ExtArgs>
    healthDepartment?: boolean | Employment$healthDepartmentArgs<ExtArgs>
  }, ExtArgs["result"]["employment"]>

  export type EmploymentSelectScalar = {
    id?: boolean
    userCpf?: boolean
    type?: boolean
    establishmentId?: boolean
    healthDepartmentId?: boolean
    role?: boolean
    hiredAt?: boolean
    firedAt?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type EmploymentOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userCpf" | "type" | "establishmentId" | "healthDepartmentId" | "role" | "hiredAt" | "firedAt" | "isActive" | "createdAt" | "updatedAt", ExtArgs["result"]["employment"]>
  export type EmploymentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    establishment?: boolean | Employment$establishmentArgs<ExtArgs>
    healthDepartment?: boolean | Employment$healthDepartmentArgs<ExtArgs>
  }
  export type EmploymentIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    establishment?: boolean | Employment$establishmentArgs<ExtArgs>
    healthDepartment?: boolean | Employment$healthDepartmentArgs<ExtArgs>
  }
  export type EmploymentIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    establishment?: boolean | Employment$establishmentArgs<ExtArgs>
    healthDepartment?: boolean | Employment$healthDepartmentArgs<ExtArgs>
  }

  export type $EmploymentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Employment"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      establishment: Prisma.$EstablishmentPayload<ExtArgs> | null
      healthDepartment: Prisma.$HealthDepartmentPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userCpf: string
      type: $Enums.EmploymentType
      establishmentId: string | null
      healthDepartmentId: string | null
      role: string
      hiredAt: Date
      firedAt: Date | null
      isActive: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["employment"]>
    composites: {}
  }

  type EmploymentGetPayload<S extends boolean | null | undefined | EmploymentDefaultArgs> = $Result.GetResult<Prisma.$EmploymentPayload, S>

  type EmploymentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<EmploymentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: EmploymentCountAggregateInputType | true
    }

  export interface EmploymentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Employment'], meta: { name: 'Employment' } }
    /**
     * Find zero or one Employment that matches the filter.
     * @param {EmploymentFindUniqueArgs} args - Arguments to find a Employment
     * @example
     * // Get one Employment
     * const employment = await prisma.employment.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends EmploymentFindUniqueArgs>(args: SelectSubset<T, EmploymentFindUniqueArgs<ExtArgs>>): Prisma__EmploymentClient<$Result.GetResult<Prisma.$EmploymentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Employment that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {EmploymentFindUniqueOrThrowArgs} args - Arguments to find a Employment
     * @example
     * // Get one Employment
     * const employment = await prisma.employment.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends EmploymentFindUniqueOrThrowArgs>(args: SelectSubset<T, EmploymentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__EmploymentClient<$Result.GetResult<Prisma.$EmploymentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Employment that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmploymentFindFirstArgs} args - Arguments to find a Employment
     * @example
     * // Get one Employment
     * const employment = await prisma.employment.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends EmploymentFindFirstArgs>(args?: SelectSubset<T, EmploymentFindFirstArgs<ExtArgs>>): Prisma__EmploymentClient<$Result.GetResult<Prisma.$EmploymentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Employment that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmploymentFindFirstOrThrowArgs} args - Arguments to find a Employment
     * @example
     * // Get one Employment
     * const employment = await prisma.employment.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends EmploymentFindFirstOrThrowArgs>(args?: SelectSubset<T, EmploymentFindFirstOrThrowArgs<ExtArgs>>): Prisma__EmploymentClient<$Result.GetResult<Prisma.$EmploymentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Employments that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmploymentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Employments
     * const employments = await prisma.employment.findMany()
     * 
     * // Get first 10 Employments
     * const employments = await prisma.employment.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const employmentWithIdOnly = await prisma.employment.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends EmploymentFindManyArgs>(args?: SelectSubset<T, EmploymentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EmploymentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Employment.
     * @param {EmploymentCreateArgs} args - Arguments to create a Employment.
     * @example
     * // Create one Employment
     * const Employment = await prisma.employment.create({
     *   data: {
     *     // ... data to create a Employment
     *   }
     * })
     * 
     */
    create<T extends EmploymentCreateArgs>(args: SelectSubset<T, EmploymentCreateArgs<ExtArgs>>): Prisma__EmploymentClient<$Result.GetResult<Prisma.$EmploymentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Employments.
     * @param {EmploymentCreateManyArgs} args - Arguments to create many Employments.
     * @example
     * // Create many Employments
     * const employment = await prisma.employment.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends EmploymentCreateManyArgs>(args?: SelectSubset<T, EmploymentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Employments and returns the data saved in the database.
     * @param {EmploymentCreateManyAndReturnArgs} args - Arguments to create many Employments.
     * @example
     * // Create many Employments
     * const employment = await prisma.employment.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Employments and only return the `id`
     * const employmentWithIdOnly = await prisma.employment.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends EmploymentCreateManyAndReturnArgs>(args?: SelectSubset<T, EmploymentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EmploymentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Employment.
     * @param {EmploymentDeleteArgs} args - Arguments to delete one Employment.
     * @example
     * // Delete one Employment
     * const Employment = await prisma.employment.delete({
     *   where: {
     *     // ... filter to delete one Employment
     *   }
     * })
     * 
     */
    delete<T extends EmploymentDeleteArgs>(args: SelectSubset<T, EmploymentDeleteArgs<ExtArgs>>): Prisma__EmploymentClient<$Result.GetResult<Prisma.$EmploymentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Employment.
     * @param {EmploymentUpdateArgs} args - Arguments to update one Employment.
     * @example
     * // Update one Employment
     * const employment = await prisma.employment.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends EmploymentUpdateArgs>(args: SelectSubset<T, EmploymentUpdateArgs<ExtArgs>>): Prisma__EmploymentClient<$Result.GetResult<Prisma.$EmploymentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Employments.
     * @param {EmploymentDeleteManyArgs} args - Arguments to filter Employments to delete.
     * @example
     * // Delete a few Employments
     * const { count } = await prisma.employment.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends EmploymentDeleteManyArgs>(args?: SelectSubset<T, EmploymentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Employments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmploymentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Employments
     * const employment = await prisma.employment.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends EmploymentUpdateManyArgs>(args: SelectSubset<T, EmploymentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Employments and returns the data updated in the database.
     * @param {EmploymentUpdateManyAndReturnArgs} args - Arguments to update many Employments.
     * @example
     * // Update many Employments
     * const employment = await prisma.employment.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Employments and only return the `id`
     * const employmentWithIdOnly = await prisma.employment.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends EmploymentUpdateManyAndReturnArgs>(args: SelectSubset<T, EmploymentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EmploymentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Employment.
     * @param {EmploymentUpsertArgs} args - Arguments to update or create a Employment.
     * @example
     * // Update or create a Employment
     * const employment = await prisma.employment.upsert({
     *   create: {
     *     // ... data to create a Employment
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Employment we want to update
     *   }
     * })
     */
    upsert<T extends EmploymentUpsertArgs>(args: SelectSubset<T, EmploymentUpsertArgs<ExtArgs>>): Prisma__EmploymentClient<$Result.GetResult<Prisma.$EmploymentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Employments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmploymentCountArgs} args - Arguments to filter Employments to count.
     * @example
     * // Count the number of Employments
     * const count = await prisma.employment.count({
     *   where: {
     *     // ... the filter for the Employments we want to count
     *   }
     * })
    **/
    count<T extends EmploymentCountArgs>(
      args?: Subset<T, EmploymentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], EmploymentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Employment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmploymentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends EmploymentAggregateArgs>(args: Subset<T, EmploymentAggregateArgs>): Prisma.PrismaPromise<GetEmploymentAggregateType<T>>

    /**
     * Group by Employment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmploymentGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends EmploymentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: EmploymentGroupByArgs['orderBy'] }
        : { orderBy?: EmploymentGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, EmploymentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEmploymentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Employment model
   */
  readonly fields: EmploymentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Employment.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__EmploymentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    establishment<T extends Employment$establishmentArgs<ExtArgs> = {}>(args?: Subset<T, Employment$establishmentArgs<ExtArgs>>): Prisma__EstablishmentClient<$Result.GetResult<Prisma.$EstablishmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    healthDepartment<T extends Employment$healthDepartmentArgs<ExtArgs> = {}>(args?: Subset<T, Employment$healthDepartmentArgs<ExtArgs>>): Prisma__HealthDepartmentClient<$Result.GetResult<Prisma.$HealthDepartmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Employment model
   */
  interface EmploymentFieldRefs {
    readonly id: FieldRef<"Employment", 'String'>
    readonly userCpf: FieldRef<"Employment", 'String'>
    readonly type: FieldRef<"Employment", 'EmploymentType'>
    readonly establishmentId: FieldRef<"Employment", 'String'>
    readonly healthDepartmentId: FieldRef<"Employment", 'String'>
    readonly role: FieldRef<"Employment", 'String'>
    readonly hiredAt: FieldRef<"Employment", 'DateTime'>
    readonly firedAt: FieldRef<"Employment", 'DateTime'>
    readonly isActive: FieldRef<"Employment", 'Boolean'>
    readonly createdAt: FieldRef<"Employment", 'DateTime'>
    readonly updatedAt: FieldRef<"Employment", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Employment findUnique
   */
  export type EmploymentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Employment
     */
    select?: EmploymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Employment
     */
    omit?: EmploymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmploymentInclude<ExtArgs> | null
    /**
     * Filter, which Employment to fetch.
     */
    where: EmploymentWhereUniqueInput
  }

  /**
   * Employment findUniqueOrThrow
   */
  export type EmploymentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Employment
     */
    select?: EmploymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Employment
     */
    omit?: EmploymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmploymentInclude<ExtArgs> | null
    /**
     * Filter, which Employment to fetch.
     */
    where: EmploymentWhereUniqueInput
  }

  /**
   * Employment findFirst
   */
  export type EmploymentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Employment
     */
    select?: EmploymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Employment
     */
    omit?: EmploymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmploymentInclude<ExtArgs> | null
    /**
     * Filter, which Employment to fetch.
     */
    where?: EmploymentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Employments to fetch.
     */
    orderBy?: EmploymentOrderByWithRelationInput | EmploymentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Employments.
     */
    cursor?: EmploymentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Employments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Employments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Employments.
     */
    distinct?: EmploymentScalarFieldEnum | EmploymentScalarFieldEnum[]
  }

  /**
   * Employment findFirstOrThrow
   */
  export type EmploymentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Employment
     */
    select?: EmploymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Employment
     */
    omit?: EmploymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmploymentInclude<ExtArgs> | null
    /**
     * Filter, which Employment to fetch.
     */
    where?: EmploymentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Employments to fetch.
     */
    orderBy?: EmploymentOrderByWithRelationInput | EmploymentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Employments.
     */
    cursor?: EmploymentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Employments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Employments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Employments.
     */
    distinct?: EmploymentScalarFieldEnum | EmploymentScalarFieldEnum[]
  }

  /**
   * Employment findMany
   */
  export type EmploymentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Employment
     */
    select?: EmploymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Employment
     */
    omit?: EmploymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmploymentInclude<ExtArgs> | null
    /**
     * Filter, which Employments to fetch.
     */
    where?: EmploymentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Employments to fetch.
     */
    orderBy?: EmploymentOrderByWithRelationInput | EmploymentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Employments.
     */
    cursor?: EmploymentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Employments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Employments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Employments.
     */
    distinct?: EmploymentScalarFieldEnum | EmploymentScalarFieldEnum[]
  }

  /**
   * Employment create
   */
  export type EmploymentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Employment
     */
    select?: EmploymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Employment
     */
    omit?: EmploymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmploymentInclude<ExtArgs> | null
    /**
     * The data needed to create a Employment.
     */
    data: XOR<EmploymentCreateInput, EmploymentUncheckedCreateInput>
  }

  /**
   * Employment createMany
   */
  export type EmploymentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Employments.
     */
    data: EmploymentCreateManyInput | EmploymentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Employment createManyAndReturn
   */
  export type EmploymentCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Employment
     */
    select?: EmploymentSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Employment
     */
    omit?: EmploymentOmit<ExtArgs> | null
    /**
     * The data used to create many Employments.
     */
    data: EmploymentCreateManyInput | EmploymentCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmploymentIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Employment update
   */
  export type EmploymentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Employment
     */
    select?: EmploymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Employment
     */
    omit?: EmploymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmploymentInclude<ExtArgs> | null
    /**
     * The data needed to update a Employment.
     */
    data: XOR<EmploymentUpdateInput, EmploymentUncheckedUpdateInput>
    /**
     * Choose, which Employment to update.
     */
    where: EmploymentWhereUniqueInput
  }

  /**
   * Employment updateMany
   */
  export type EmploymentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Employments.
     */
    data: XOR<EmploymentUpdateManyMutationInput, EmploymentUncheckedUpdateManyInput>
    /**
     * Filter which Employments to update
     */
    where?: EmploymentWhereInput
    /**
     * Limit how many Employments to update.
     */
    limit?: number
  }

  /**
   * Employment updateManyAndReturn
   */
  export type EmploymentUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Employment
     */
    select?: EmploymentSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Employment
     */
    omit?: EmploymentOmit<ExtArgs> | null
    /**
     * The data used to update Employments.
     */
    data: XOR<EmploymentUpdateManyMutationInput, EmploymentUncheckedUpdateManyInput>
    /**
     * Filter which Employments to update
     */
    where?: EmploymentWhereInput
    /**
     * Limit how many Employments to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmploymentIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Employment upsert
   */
  export type EmploymentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Employment
     */
    select?: EmploymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Employment
     */
    omit?: EmploymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmploymentInclude<ExtArgs> | null
    /**
     * The filter to search for the Employment to update in case it exists.
     */
    where: EmploymentWhereUniqueInput
    /**
     * In case the Employment found by the `where` argument doesn't exist, create a new Employment with this data.
     */
    create: XOR<EmploymentCreateInput, EmploymentUncheckedCreateInput>
    /**
     * In case the Employment was found with the provided `where` argument, update it with this data.
     */
    update: XOR<EmploymentUpdateInput, EmploymentUncheckedUpdateInput>
  }

  /**
   * Employment delete
   */
  export type EmploymentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Employment
     */
    select?: EmploymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Employment
     */
    omit?: EmploymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmploymentInclude<ExtArgs> | null
    /**
     * Filter which Employment to delete.
     */
    where: EmploymentWhereUniqueInput
  }

  /**
   * Employment deleteMany
   */
  export type EmploymentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Employments to delete
     */
    where?: EmploymentWhereInput
    /**
     * Limit how many Employments to delete.
     */
    limit?: number
  }

  /**
   * Employment.establishment
   */
  export type Employment$establishmentArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Establishment
     */
    select?: EstablishmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Establishment
     */
    omit?: EstablishmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EstablishmentInclude<ExtArgs> | null
    where?: EstablishmentWhereInput
  }

  /**
   * Employment.healthDepartment
   */
  export type Employment$healthDepartmentArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the HealthDepartment
     */
    select?: HealthDepartmentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the HealthDepartment
     */
    omit?: HealthDepartmentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: HealthDepartmentInclude<ExtArgs> | null
    where?: HealthDepartmentWhereInput
  }

  /**
   * Employment without action
   */
  export type EmploymentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Employment
     */
    select?: EmploymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Employment
     */
    omit?: EmploymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmploymentInclude<ExtArgs> | null
  }


  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserMinAggregateOutputType = {
    cpfOrCns: string | null
    name: string | null
    password: string | null
    birthDate: Date | null
    phone: string | null
    email: string | null
    race: $Enums.Race | null
    addressId: string | null
    role: $Enums.UserRoleEnum | null
  }

  export type UserMaxAggregateOutputType = {
    cpfOrCns: string | null
    name: string | null
    password: string | null
    birthDate: Date | null
    phone: string | null
    email: string | null
    race: $Enums.Race | null
    addressId: string | null
    role: $Enums.UserRoleEnum | null
  }

  export type UserCountAggregateOutputType = {
    cpfOrCns: number
    name: number
    password: number
    birthDate: number
    phone: number
    email: number
    race: number
    addressId: number
    role: number
    _all: number
  }


  export type UserMinAggregateInputType = {
    cpfOrCns?: true
    name?: true
    password?: true
    birthDate?: true
    phone?: true
    email?: true
    race?: true
    addressId?: true
    role?: true
  }

  export type UserMaxAggregateInputType = {
    cpfOrCns?: true
    name?: true
    password?: true
    birthDate?: true
    phone?: true
    email?: true
    race?: true
    addressId?: true
    role?: true
  }

  export type UserCountAggregateInputType = {
    cpfOrCns?: true
    name?: true
    password?: true
    birthDate?: true
    phone?: true
    email?: true
    race?: true
    addressId?: true
    role?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    cpfOrCns: string
    name: string
    password: string
    birthDate: Date
    phone: string | null
    email: string | null
    race: $Enums.Race
    addressId: string | null
    role: $Enums.UserRoleEnum
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    cpfOrCns?: boolean
    name?: boolean
    password?: boolean
    birthDate?: boolean
    phone?: boolean
    email?: boolean
    race?: boolean
    addressId?: boolean
    role?: boolean
    address?: boolean | User$addressArgs<ExtArgs>
    proceduresAsPatient?: boolean | User$proceduresAsPatientArgs<ExtArgs>
    proceduresAsProfessional?: boolean | User$proceduresAsProfessionalArgs<ExtArgs>
    proceduresEntered?: boolean | User$proceduresEnteredArgs<ExtArgs>
    employments?: boolean | User$employmentsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    cpfOrCns?: boolean
    name?: boolean
    password?: boolean
    birthDate?: boolean
    phone?: boolean
    email?: boolean
    race?: boolean
    addressId?: boolean
    role?: boolean
    address?: boolean | User$addressArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    cpfOrCns?: boolean
    name?: boolean
    password?: boolean
    birthDate?: boolean
    phone?: boolean
    email?: boolean
    race?: boolean
    addressId?: boolean
    role?: boolean
    address?: boolean | User$addressArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    cpfOrCns?: boolean
    name?: boolean
    password?: boolean
    birthDate?: boolean
    phone?: boolean
    email?: boolean
    race?: boolean
    addressId?: boolean
    role?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"cpfOrCns" | "name" | "password" | "birthDate" | "phone" | "email" | "race" | "addressId" | "role", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    address?: boolean | User$addressArgs<ExtArgs>
    proceduresAsPatient?: boolean | User$proceduresAsPatientArgs<ExtArgs>
    proceduresAsProfessional?: boolean | User$proceduresAsProfessionalArgs<ExtArgs>
    proceduresEntered?: boolean | User$proceduresEnteredArgs<ExtArgs>
    employments?: boolean | User$employmentsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    address?: boolean | User$addressArgs<ExtArgs>
  }
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    address?: boolean | User$addressArgs<ExtArgs>
  }

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      address: Prisma.$AddressPayload<ExtArgs> | null
      proceduresAsPatient: Prisma.$ProcedurePayload<ExtArgs>[]
      proceduresAsProfessional: Prisma.$ProcedurePayload<ExtArgs>[]
      proceduresEntered: Prisma.$ProcedurePayload<ExtArgs>[]
      employments: Prisma.$EmploymentPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      cpfOrCns: string
      name: string
      password: string
      birthDate: Date
      phone: string | null
      email: string | null
      race: $Enums.Race
      addressId: string | null
      role: $Enums.UserRoleEnum
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `cpfOrCns`
     * const userWithCpfOrCnsOnly = await prisma.user.findMany({ select: { cpfOrCns: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `cpfOrCns`
     * const userWithCpfOrCnsOnly = await prisma.user.createManyAndReturn({
     *   select: { cpfOrCns: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `cpfOrCns`
     * const userWithCpfOrCnsOnly = await prisma.user.updateManyAndReturn({
     *   select: { cpfOrCns: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    address<T extends User$addressArgs<ExtArgs> = {}>(args?: Subset<T, User$addressArgs<ExtArgs>>): Prisma__AddressClient<$Result.GetResult<Prisma.$AddressPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    proceduresAsPatient<T extends User$proceduresAsPatientArgs<ExtArgs> = {}>(args?: Subset<T, User$proceduresAsPatientArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProcedurePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    proceduresAsProfessional<T extends User$proceduresAsProfessionalArgs<ExtArgs> = {}>(args?: Subset<T, User$proceduresAsProfessionalArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProcedurePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    proceduresEntered<T extends User$proceduresEnteredArgs<ExtArgs> = {}>(args?: Subset<T, User$proceduresEnteredArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProcedurePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    employments<T extends User$employmentsArgs<ExtArgs> = {}>(args?: Subset<T, User$employmentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EmploymentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly cpfOrCns: FieldRef<"User", 'String'>
    readonly name: FieldRef<"User", 'String'>
    readonly password: FieldRef<"User", 'String'>
    readonly birthDate: FieldRef<"User", 'DateTime'>
    readonly phone: FieldRef<"User", 'String'>
    readonly email: FieldRef<"User", 'String'>
    readonly race: FieldRef<"User", 'Race'>
    readonly addressId: FieldRef<"User", 'String'>
    readonly role: FieldRef<"User", 'UserRoleEnum'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User.address
   */
  export type User$addressArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Address
     */
    select?: AddressSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Address
     */
    omit?: AddressOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AddressInclude<ExtArgs> | null
    where?: AddressWhereInput
  }

  /**
   * User.proceduresAsPatient
   */
  export type User$proceduresAsPatientArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Procedure
     */
    select?: ProcedureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Procedure
     */
    omit?: ProcedureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProcedureInclude<ExtArgs> | null
    where?: ProcedureWhereInput
    orderBy?: ProcedureOrderByWithRelationInput | ProcedureOrderByWithRelationInput[]
    cursor?: ProcedureWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProcedureScalarFieldEnum | ProcedureScalarFieldEnum[]
  }

  /**
   * User.proceduresAsProfessional
   */
  export type User$proceduresAsProfessionalArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Procedure
     */
    select?: ProcedureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Procedure
     */
    omit?: ProcedureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProcedureInclude<ExtArgs> | null
    where?: ProcedureWhereInput
    orderBy?: ProcedureOrderByWithRelationInput | ProcedureOrderByWithRelationInput[]
    cursor?: ProcedureWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProcedureScalarFieldEnum | ProcedureScalarFieldEnum[]
  }

  /**
   * User.proceduresEntered
   */
  export type User$proceduresEnteredArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Procedure
     */
    select?: ProcedureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Procedure
     */
    omit?: ProcedureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProcedureInclude<ExtArgs> | null
    where?: ProcedureWhereInput
    orderBy?: ProcedureOrderByWithRelationInput | ProcedureOrderByWithRelationInput[]
    cursor?: ProcedureWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProcedureScalarFieldEnum | ProcedureScalarFieldEnum[]
  }

  /**
   * User.employments
   */
  export type User$employmentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Employment
     */
    select?: EmploymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Employment
     */
    omit?: EmploymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EmploymentInclude<ExtArgs> | null
    where?: EmploymentWhereInput
    orderBy?: EmploymentOrderByWithRelationInput | EmploymentOrderByWithRelationInput[]
    cursor?: EmploymentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: EmploymentScalarFieldEnum | EmploymentScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model Procedure
   */

  export type AggregateProcedure = {
    _count: ProcedureCountAggregateOutputType | null
    _avg: ProcedureAvgAggregateOutputType | null
    _sum: ProcedureSumAggregateOutputType | null
    _min: ProcedureMinAggregateOutputType | null
    _max: ProcedureMaxAggregateOutputType | null
  }

  export type ProcedureAvgAggregateOutputType = {
    code: number | null
  }

  export type ProcedureSumAggregateOutputType = {
    code: number | null
  }

  export type ProcedureMinAggregateOutputType = {
    id: string | null
    code: number | null
    date: Date | null
    establishmentId: string | null
    patientCpf: string | null
    professionalCpf: string | null
    enteredByCpf: string | null
  }

  export type ProcedureMaxAggregateOutputType = {
    id: string | null
    code: number | null
    date: Date | null
    establishmentId: string | null
    patientCpf: string | null
    professionalCpf: string | null
    enteredByCpf: string | null
  }

  export type ProcedureCountAggregateOutputType = {
    id: number
    code: number
    date: number
    establishmentId: number
    patientCpf: number
    professionalCpf: number
    enteredByCpf: number
    _all: number
  }


  export type ProcedureAvgAggregateInputType = {
    code?: true
  }

  export type ProcedureSumAggregateInputType = {
    code?: true
  }

  export type ProcedureMinAggregateInputType = {
    id?: true
    code?: true
    date?: true
    establishmentId?: true
    patientCpf?: true
    professionalCpf?: true
    enteredByCpf?: true
  }

  export type ProcedureMaxAggregateInputType = {
    id?: true
    code?: true
    date?: true
    establishmentId?: true
    patientCpf?: true
    professionalCpf?: true
    enteredByCpf?: true
  }

  export type ProcedureCountAggregateInputType = {
    id?: true
    code?: true
    date?: true
    establishmentId?: true
    patientCpf?: true
    professionalCpf?: true
    enteredByCpf?: true
    _all?: true
  }

  export type ProcedureAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Procedure to aggregate.
     */
    where?: ProcedureWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Procedures to fetch.
     */
    orderBy?: ProcedureOrderByWithRelationInput | ProcedureOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ProcedureWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Procedures from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Procedures.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Procedures
    **/
    _count?: true | ProcedureCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ProcedureAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ProcedureSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProcedureMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProcedureMaxAggregateInputType
  }

  export type GetProcedureAggregateType<T extends ProcedureAggregateArgs> = {
        [P in keyof T & keyof AggregateProcedure]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProcedure[P]>
      : GetScalarType<T[P], AggregateProcedure[P]>
  }




  export type ProcedureGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ProcedureWhereInput
    orderBy?: ProcedureOrderByWithAggregationInput | ProcedureOrderByWithAggregationInput[]
    by: ProcedureScalarFieldEnum[] | ProcedureScalarFieldEnum
    having?: ProcedureScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProcedureCountAggregateInputType | true
    _avg?: ProcedureAvgAggregateInputType
    _sum?: ProcedureSumAggregateInputType
    _min?: ProcedureMinAggregateInputType
    _max?: ProcedureMaxAggregateInputType
  }

  export type ProcedureGroupByOutputType = {
    id: string
    code: number
    date: Date
    establishmentId: string
    patientCpf: string
    professionalCpf: string
    enteredByCpf: string
    _count: ProcedureCountAggregateOutputType | null
    _avg: ProcedureAvgAggregateOutputType | null
    _sum: ProcedureSumAggregateOutputType | null
    _min: ProcedureMinAggregateOutputType | null
    _max: ProcedureMaxAggregateOutputType | null
  }

  type GetProcedureGroupByPayload<T extends ProcedureGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProcedureGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProcedureGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProcedureGroupByOutputType[P]>
            : GetScalarType<T[P], ProcedureGroupByOutputType[P]>
        }
      >
    >


  export type ProcedureSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    date?: boolean
    establishmentId?: boolean
    patientCpf?: boolean
    professionalCpf?: boolean
    enteredByCpf?: boolean
    establishment?: boolean | EstablishmentDefaultArgs<ExtArgs>
    patient?: boolean | UserDefaultArgs<ExtArgs>
    professional?: boolean | UserDefaultArgs<ExtArgs>
    enteredBy?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["procedure"]>

  export type ProcedureSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    date?: boolean
    establishmentId?: boolean
    patientCpf?: boolean
    professionalCpf?: boolean
    enteredByCpf?: boolean
    establishment?: boolean | EstablishmentDefaultArgs<ExtArgs>
    patient?: boolean | UserDefaultArgs<ExtArgs>
    professional?: boolean | UserDefaultArgs<ExtArgs>
    enteredBy?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["procedure"]>

  export type ProcedureSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    date?: boolean
    establishmentId?: boolean
    patientCpf?: boolean
    professionalCpf?: boolean
    enteredByCpf?: boolean
    establishment?: boolean | EstablishmentDefaultArgs<ExtArgs>
    patient?: boolean | UserDefaultArgs<ExtArgs>
    professional?: boolean | UserDefaultArgs<ExtArgs>
    enteredBy?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["procedure"]>

  export type ProcedureSelectScalar = {
    id?: boolean
    code?: boolean
    date?: boolean
    establishmentId?: boolean
    patientCpf?: boolean
    professionalCpf?: boolean
    enteredByCpf?: boolean
  }

  export type ProcedureOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "code" | "date" | "establishmentId" | "patientCpf" | "professionalCpf" | "enteredByCpf", ExtArgs["result"]["procedure"]>
  export type ProcedureInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    establishment?: boolean | EstablishmentDefaultArgs<ExtArgs>
    patient?: boolean | UserDefaultArgs<ExtArgs>
    professional?: boolean | UserDefaultArgs<ExtArgs>
    enteredBy?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type ProcedureIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    establishment?: boolean | EstablishmentDefaultArgs<ExtArgs>
    patient?: boolean | UserDefaultArgs<ExtArgs>
    professional?: boolean | UserDefaultArgs<ExtArgs>
    enteredBy?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type ProcedureIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    establishment?: boolean | EstablishmentDefaultArgs<ExtArgs>
    patient?: boolean | UserDefaultArgs<ExtArgs>
    professional?: boolean | UserDefaultArgs<ExtArgs>
    enteredBy?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $ProcedurePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Procedure"
    objects: {
      establishment: Prisma.$EstablishmentPayload<ExtArgs>
      patient: Prisma.$UserPayload<ExtArgs>
      professional: Prisma.$UserPayload<ExtArgs>
      enteredBy: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      code: number
      date: Date
      establishmentId: string
      patientCpf: string
      professionalCpf: string
      enteredByCpf: string
    }, ExtArgs["result"]["procedure"]>
    composites: {}
  }

  type ProcedureGetPayload<S extends boolean | null | undefined | ProcedureDefaultArgs> = $Result.GetResult<Prisma.$ProcedurePayload, S>

  type ProcedureCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ProcedureFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProcedureCountAggregateInputType | true
    }

  export interface ProcedureDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Procedure'], meta: { name: 'Procedure' } }
    /**
     * Find zero or one Procedure that matches the filter.
     * @param {ProcedureFindUniqueArgs} args - Arguments to find a Procedure
     * @example
     * // Get one Procedure
     * const procedure = await prisma.procedure.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProcedureFindUniqueArgs>(args: SelectSubset<T, ProcedureFindUniqueArgs<ExtArgs>>): Prisma__ProcedureClient<$Result.GetResult<Prisma.$ProcedurePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Procedure that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ProcedureFindUniqueOrThrowArgs} args - Arguments to find a Procedure
     * @example
     * // Get one Procedure
     * const procedure = await prisma.procedure.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProcedureFindUniqueOrThrowArgs>(args: SelectSubset<T, ProcedureFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ProcedureClient<$Result.GetResult<Prisma.$ProcedurePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Procedure that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProcedureFindFirstArgs} args - Arguments to find a Procedure
     * @example
     * // Get one Procedure
     * const procedure = await prisma.procedure.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProcedureFindFirstArgs>(args?: SelectSubset<T, ProcedureFindFirstArgs<ExtArgs>>): Prisma__ProcedureClient<$Result.GetResult<Prisma.$ProcedurePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Procedure that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProcedureFindFirstOrThrowArgs} args - Arguments to find a Procedure
     * @example
     * // Get one Procedure
     * const procedure = await prisma.procedure.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProcedureFindFirstOrThrowArgs>(args?: SelectSubset<T, ProcedureFindFirstOrThrowArgs<ExtArgs>>): Prisma__ProcedureClient<$Result.GetResult<Prisma.$ProcedurePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Procedures that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProcedureFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Procedures
     * const procedures = await prisma.procedure.findMany()
     * 
     * // Get first 10 Procedures
     * const procedures = await prisma.procedure.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const procedureWithIdOnly = await prisma.procedure.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ProcedureFindManyArgs>(args?: SelectSubset<T, ProcedureFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProcedurePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Procedure.
     * @param {ProcedureCreateArgs} args - Arguments to create a Procedure.
     * @example
     * // Create one Procedure
     * const Procedure = await prisma.procedure.create({
     *   data: {
     *     // ... data to create a Procedure
     *   }
     * })
     * 
     */
    create<T extends ProcedureCreateArgs>(args: SelectSubset<T, ProcedureCreateArgs<ExtArgs>>): Prisma__ProcedureClient<$Result.GetResult<Prisma.$ProcedurePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Procedures.
     * @param {ProcedureCreateManyArgs} args - Arguments to create many Procedures.
     * @example
     * // Create many Procedures
     * const procedure = await prisma.procedure.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ProcedureCreateManyArgs>(args?: SelectSubset<T, ProcedureCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Procedures and returns the data saved in the database.
     * @param {ProcedureCreateManyAndReturnArgs} args - Arguments to create many Procedures.
     * @example
     * // Create many Procedures
     * const procedure = await prisma.procedure.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Procedures and only return the `id`
     * const procedureWithIdOnly = await prisma.procedure.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ProcedureCreateManyAndReturnArgs>(args?: SelectSubset<T, ProcedureCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProcedurePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Procedure.
     * @param {ProcedureDeleteArgs} args - Arguments to delete one Procedure.
     * @example
     * // Delete one Procedure
     * const Procedure = await prisma.procedure.delete({
     *   where: {
     *     // ... filter to delete one Procedure
     *   }
     * })
     * 
     */
    delete<T extends ProcedureDeleteArgs>(args: SelectSubset<T, ProcedureDeleteArgs<ExtArgs>>): Prisma__ProcedureClient<$Result.GetResult<Prisma.$ProcedurePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Procedure.
     * @param {ProcedureUpdateArgs} args - Arguments to update one Procedure.
     * @example
     * // Update one Procedure
     * const procedure = await prisma.procedure.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ProcedureUpdateArgs>(args: SelectSubset<T, ProcedureUpdateArgs<ExtArgs>>): Prisma__ProcedureClient<$Result.GetResult<Prisma.$ProcedurePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Procedures.
     * @param {ProcedureDeleteManyArgs} args - Arguments to filter Procedures to delete.
     * @example
     * // Delete a few Procedures
     * const { count } = await prisma.procedure.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ProcedureDeleteManyArgs>(args?: SelectSubset<T, ProcedureDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Procedures.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProcedureUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Procedures
     * const procedure = await prisma.procedure.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ProcedureUpdateManyArgs>(args: SelectSubset<T, ProcedureUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Procedures and returns the data updated in the database.
     * @param {ProcedureUpdateManyAndReturnArgs} args - Arguments to update many Procedures.
     * @example
     * // Update many Procedures
     * const procedure = await prisma.procedure.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Procedures and only return the `id`
     * const procedureWithIdOnly = await prisma.procedure.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ProcedureUpdateManyAndReturnArgs>(args: SelectSubset<T, ProcedureUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ProcedurePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Procedure.
     * @param {ProcedureUpsertArgs} args - Arguments to update or create a Procedure.
     * @example
     * // Update or create a Procedure
     * const procedure = await prisma.procedure.upsert({
     *   create: {
     *     // ... data to create a Procedure
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Procedure we want to update
     *   }
     * })
     */
    upsert<T extends ProcedureUpsertArgs>(args: SelectSubset<T, ProcedureUpsertArgs<ExtArgs>>): Prisma__ProcedureClient<$Result.GetResult<Prisma.$ProcedurePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Procedures.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProcedureCountArgs} args - Arguments to filter Procedures to count.
     * @example
     * // Count the number of Procedures
     * const count = await prisma.procedure.count({
     *   where: {
     *     // ... the filter for the Procedures we want to count
     *   }
     * })
    **/
    count<T extends ProcedureCountArgs>(
      args?: Subset<T, ProcedureCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProcedureCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Procedure.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProcedureAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ProcedureAggregateArgs>(args: Subset<T, ProcedureAggregateArgs>): Prisma.PrismaPromise<GetProcedureAggregateType<T>>

    /**
     * Group by Procedure.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProcedureGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ProcedureGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ProcedureGroupByArgs['orderBy'] }
        : { orderBy?: ProcedureGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ProcedureGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProcedureGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Procedure model
   */
  readonly fields: ProcedureFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Procedure.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ProcedureClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    establishment<T extends EstablishmentDefaultArgs<ExtArgs> = {}>(args?: Subset<T, EstablishmentDefaultArgs<ExtArgs>>): Prisma__EstablishmentClient<$Result.GetResult<Prisma.$EstablishmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    patient<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    professional<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    enteredBy<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Procedure model
   */
  interface ProcedureFieldRefs {
    readonly id: FieldRef<"Procedure", 'String'>
    readonly code: FieldRef<"Procedure", 'Int'>
    readonly date: FieldRef<"Procedure", 'DateTime'>
    readonly establishmentId: FieldRef<"Procedure", 'String'>
    readonly patientCpf: FieldRef<"Procedure", 'String'>
    readonly professionalCpf: FieldRef<"Procedure", 'String'>
    readonly enteredByCpf: FieldRef<"Procedure", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Procedure findUnique
   */
  export type ProcedureFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Procedure
     */
    select?: ProcedureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Procedure
     */
    omit?: ProcedureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProcedureInclude<ExtArgs> | null
    /**
     * Filter, which Procedure to fetch.
     */
    where: ProcedureWhereUniqueInput
  }

  /**
   * Procedure findUniqueOrThrow
   */
  export type ProcedureFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Procedure
     */
    select?: ProcedureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Procedure
     */
    omit?: ProcedureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProcedureInclude<ExtArgs> | null
    /**
     * Filter, which Procedure to fetch.
     */
    where: ProcedureWhereUniqueInput
  }

  /**
   * Procedure findFirst
   */
  export type ProcedureFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Procedure
     */
    select?: ProcedureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Procedure
     */
    omit?: ProcedureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProcedureInclude<ExtArgs> | null
    /**
     * Filter, which Procedure to fetch.
     */
    where?: ProcedureWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Procedures to fetch.
     */
    orderBy?: ProcedureOrderByWithRelationInput | ProcedureOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Procedures.
     */
    cursor?: ProcedureWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Procedures from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Procedures.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Procedures.
     */
    distinct?: ProcedureScalarFieldEnum | ProcedureScalarFieldEnum[]
  }

  /**
   * Procedure findFirstOrThrow
   */
  export type ProcedureFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Procedure
     */
    select?: ProcedureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Procedure
     */
    omit?: ProcedureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProcedureInclude<ExtArgs> | null
    /**
     * Filter, which Procedure to fetch.
     */
    where?: ProcedureWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Procedures to fetch.
     */
    orderBy?: ProcedureOrderByWithRelationInput | ProcedureOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Procedures.
     */
    cursor?: ProcedureWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Procedures from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Procedures.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Procedures.
     */
    distinct?: ProcedureScalarFieldEnum | ProcedureScalarFieldEnum[]
  }

  /**
   * Procedure findMany
   */
  export type ProcedureFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Procedure
     */
    select?: ProcedureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Procedure
     */
    omit?: ProcedureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProcedureInclude<ExtArgs> | null
    /**
     * Filter, which Procedures to fetch.
     */
    where?: ProcedureWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Procedures to fetch.
     */
    orderBy?: ProcedureOrderByWithRelationInput | ProcedureOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Procedures.
     */
    cursor?: ProcedureWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Procedures from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Procedures.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Procedures.
     */
    distinct?: ProcedureScalarFieldEnum | ProcedureScalarFieldEnum[]
  }

  /**
   * Procedure create
   */
  export type ProcedureCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Procedure
     */
    select?: ProcedureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Procedure
     */
    omit?: ProcedureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProcedureInclude<ExtArgs> | null
    /**
     * The data needed to create a Procedure.
     */
    data: XOR<ProcedureCreateInput, ProcedureUncheckedCreateInput>
  }

  /**
   * Procedure createMany
   */
  export type ProcedureCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Procedures.
     */
    data: ProcedureCreateManyInput | ProcedureCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Procedure createManyAndReturn
   */
  export type ProcedureCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Procedure
     */
    select?: ProcedureSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Procedure
     */
    omit?: ProcedureOmit<ExtArgs> | null
    /**
     * The data used to create many Procedures.
     */
    data: ProcedureCreateManyInput | ProcedureCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProcedureIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Procedure update
   */
  export type ProcedureUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Procedure
     */
    select?: ProcedureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Procedure
     */
    omit?: ProcedureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProcedureInclude<ExtArgs> | null
    /**
     * The data needed to update a Procedure.
     */
    data: XOR<ProcedureUpdateInput, ProcedureUncheckedUpdateInput>
    /**
     * Choose, which Procedure to update.
     */
    where: ProcedureWhereUniqueInput
  }

  /**
   * Procedure updateMany
   */
  export type ProcedureUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Procedures.
     */
    data: XOR<ProcedureUpdateManyMutationInput, ProcedureUncheckedUpdateManyInput>
    /**
     * Filter which Procedures to update
     */
    where?: ProcedureWhereInput
    /**
     * Limit how many Procedures to update.
     */
    limit?: number
  }

  /**
   * Procedure updateManyAndReturn
   */
  export type ProcedureUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Procedure
     */
    select?: ProcedureSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Procedure
     */
    omit?: ProcedureOmit<ExtArgs> | null
    /**
     * The data used to update Procedures.
     */
    data: XOR<ProcedureUpdateManyMutationInput, ProcedureUncheckedUpdateManyInput>
    /**
     * Filter which Procedures to update
     */
    where?: ProcedureWhereInput
    /**
     * Limit how many Procedures to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProcedureIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Procedure upsert
   */
  export type ProcedureUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Procedure
     */
    select?: ProcedureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Procedure
     */
    omit?: ProcedureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProcedureInclude<ExtArgs> | null
    /**
     * The filter to search for the Procedure to update in case it exists.
     */
    where: ProcedureWhereUniqueInput
    /**
     * In case the Procedure found by the `where` argument doesn't exist, create a new Procedure with this data.
     */
    create: XOR<ProcedureCreateInput, ProcedureUncheckedCreateInput>
    /**
     * In case the Procedure was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ProcedureUpdateInput, ProcedureUncheckedUpdateInput>
  }

  /**
   * Procedure delete
   */
  export type ProcedureDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Procedure
     */
    select?: ProcedureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Procedure
     */
    omit?: ProcedureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProcedureInclude<ExtArgs> | null
    /**
     * Filter which Procedure to delete.
     */
    where: ProcedureWhereUniqueInput
  }

  /**
   * Procedure deleteMany
   */
  export type ProcedureDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Procedures to delete
     */
    where?: ProcedureWhereInput
    /**
     * Limit how many Procedures to delete.
     */
    limit?: number
  }

  /**
   * Procedure without action
   */
  export type ProcedureDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Procedure
     */
    select?: ProcedureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Procedure
     */
    omit?: ProcedureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ProcedureInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const HealthDepartmentScalarFieldEnum: {
    id: 'id',
    name: 'name',
    city: 'city',
    state: 'state',
    addressId: 'addressId'
  };

  export type HealthDepartmentScalarFieldEnum = (typeof HealthDepartmentScalarFieldEnum)[keyof typeof HealthDepartmentScalarFieldEnum]


  export const EstablishmentScalarFieldEnum: {
    id: 'id',
    name: 'name',
    healthDepartmentId: 'healthDepartmentId'
  };

  export type EstablishmentScalarFieldEnum = (typeof EstablishmentScalarFieldEnum)[keyof typeof EstablishmentScalarFieldEnum]


  export const AddressScalarFieldEnum: {
    id: 'id',
    street: 'street',
    city: 'city',
    state: 'state',
    zipCode: 'zipCode',
    neighborhood: 'neighborhood'
  };

  export type AddressScalarFieldEnum = (typeof AddressScalarFieldEnum)[keyof typeof AddressScalarFieldEnum]


  export const EmploymentScalarFieldEnum: {
    id: 'id',
    userCpf: 'userCpf',
    type: 'type',
    establishmentId: 'establishmentId',
    healthDepartmentId: 'healthDepartmentId',
    role: 'role',
    hiredAt: 'hiredAt',
    firedAt: 'firedAt',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type EmploymentScalarFieldEnum = (typeof EmploymentScalarFieldEnum)[keyof typeof EmploymentScalarFieldEnum]


  export const UserScalarFieldEnum: {
    cpfOrCns: 'cpfOrCns',
    name: 'name',
    password: 'password',
    birthDate: 'birthDate',
    phone: 'phone',
    email: 'email',
    race: 'race',
    addressId: 'addressId',
    role: 'role'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const ProcedureScalarFieldEnum: {
    id: 'id',
    code: 'code',
    date: 'date',
    establishmentId: 'establishmentId',
    patientCpf: 'patientCpf',
    professionalCpf: 'professionalCpf',
    enteredByCpf: 'enteredByCpf'
  };

  export type ProcedureScalarFieldEnum = (typeof ProcedureScalarFieldEnum)[keyof typeof ProcedureScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'EmploymentType'
   */
  export type EnumEmploymentTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'EmploymentType'>
    


  /**
   * Reference to a field of type 'EmploymentType[]'
   */
  export type ListEnumEmploymentTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'EmploymentType[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'Race'
   */
  export type EnumRaceFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Race'>
    


  /**
   * Reference to a field of type 'Race[]'
   */
  export type ListEnumRaceFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Race[]'>
    


  /**
   * Reference to a field of type 'UserRoleEnum'
   */
  export type EnumUserRoleEnumFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'UserRoleEnum'>
    


  /**
   * Reference to a field of type 'UserRoleEnum[]'
   */
  export type ListEnumUserRoleEnumFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'UserRoleEnum[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type HealthDepartmentWhereInput = {
    AND?: HealthDepartmentWhereInput | HealthDepartmentWhereInput[]
    OR?: HealthDepartmentWhereInput[]
    NOT?: HealthDepartmentWhereInput | HealthDepartmentWhereInput[]
    id?: StringFilter<"HealthDepartment"> | string
    name?: StringFilter<"HealthDepartment"> | string
    city?: StringFilter<"HealthDepartment"> | string
    state?: StringFilter<"HealthDepartment"> | string
    addressId?: StringNullableFilter<"HealthDepartment"> | string | null
    address?: XOR<AddressNullableScalarRelationFilter, AddressWhereInput> | null
    establishments?: EstablishmentListRelationFilter
    employments?: EmploymentListRelationFilter
  }

  export type HealthDepartmentOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    city?: SortOrder
    state?: SortOrder
    addressId?: SortOrderInput | SortOrder
    address?: AddressOrderByWithRelationInput
    establishments?: EstablishmentOrderByRelationAggregateInput
    employments?: EmploymentOrderByRelationAggregateInput
  }

  export type HealthDepartmentWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: HealthDepartmentWhereInput | HealthDepartmentWhereInput[]
    OR?: HealthDepartmentWhereInput[]
    NOT?: HealthDepartmentWhereInput | HealthDepartmentWhereInput[]
    name?: StringFilter<"HealthDepartment"> | string
    city?: StringFilter<"HealthDepartment"> | string
    state?: StringFilter<"HealthDepartment"> | string
    addressId?: StringNullableFilter<"HealthDepartment"> | string | null
    address?: XOR<AddressNullableScalarRelationFilter, AddressWhereInput> | null
    establishments?: EstablishmentListRelationFilter
    employments?: EmploymentListRelationFilter
  }, "id">

  export type HealthDepartmentOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    city?: SortOrder
    state?: SortOrder
    addressId?: SortOrderInput | SortOrder
    _count?: HealthDepartmentCountOrderByAggregateInput
    _max?: HealthDepartmentMaxOrderByAggregateInput
    _min?: HealthDepartmentMinOrderByAggregateInput
  }

  export type HealthDepartmentScalarWhereWithAggregatesInput = {
    AND?: HealthDepartmentScalarWhereWithAggregatesInput | HealthDepartmentScalarWhereWithAggregatesInput[]
    OR?: HealthDepartmentScalarWhereWithAggregatesInput[]
    NOT?: HealthDepartmentScalarWhereWithAggregatesInput | HealthDepartmentScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"HealthDepartment"> | string
    name?: StringWithAggregatesFilter<"HealthDepartment"> | string
    city?: StringWithAggregatesFilter<"HealthDepartment"> | string
    state?: StringWithAggregatesFilter<"HealthDepartment"> | string
    addressId?: StringNullableWithAggregatesFilter<"HealthDepartment"> | string | null
  }

  export type EstablishmentWhereInput = {
    AND?: EstablishmentWhereInput | EstablishmentWhereInput[]
    OR?: EstablishmentWhereInput[]
    NOT?: EstablishmentWhereInput | EstablishmentWhereInput[]
    id?: StringFilter<"Establishment"> | string
    name?: StringFilter<"Establishment"> | string
    healthDepartmentId?: StringNullableFilter<"Establishment"> | string | null
    healthDepartment?: XOR<HealthDepartmentNullableScalarRelationFilter, HealthDepartmentWhereInput> | null
    procedures?: ProcedureListRelationFilter
    employments?: EmploymentListRelationFilter
  }

  export type EstablishmentOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    healthDepartmentId?: SortOrderInput | SortOrder
    healthDepartment?: HealthDepartmentOrderByWithRelationInput
    procedures?: ProcedureOrderByRelationAggregateInput
    employments?: EmploymentOrderByRelationAggregateInput
  }

  export type EstablishmentWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: EstablishmentWhereInput | EstablishmentWhereInput[]
    OR?: EstablishmentWhereInput[]
    NOT?: EstablishmentWhereInput | EstablishmentWhereInput[]
    name?: StringFilter<"Establishment"> | string
    healthDepartmentId?: StringNullableFilter<"Establishment"> | string | null
    healthDepartment?: XOR<HealthDepartmentNullableScalarRelationFilter, HealthDepartmentWhereInput> | null
    procedures?: ProcedureListRelationFilter
    employments?: EmploymentListRelationFilter
  }, "id">

  export type EstablishmentOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    healthDepartmentId?: SortOrderInput | SortOrder
    _count?: EstablishmentCountOrderByAggregateInput
    _max?: EstablishmentMaxOrderByAggregateInput
    _min?: EstablishmentMinOrderByAggregateInput
  }

  export type EstablishmentScalarWhereWithAggregatesInput = {
    AND?: EstablishmentScalarWhereWithAggregatesInput | EstablishmentScalarWhereWithAggregatesInput[]
    OR?: EstablishmentScalarWhereWithAggregatesInput[]
    NOT?: EstablishmentScalarWhereWithAggregatesInput | EstablishmentScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Establishment"> | string
    name?: StringWithAggregatesFilter<"Establishment"> | string
    healthDepartmentId?: StringNullableWithAggregatesFilter<"Establishment"> | string | null
  }

  export type AddressWhereInput = {
    AND?: AddressWhereInput | AddressWhereInput[]
    OR?: AddressWhereInput[]
    NOT?: AddressWhereInput | AddressWhereInput[]
    id?: StringFilter<"Address"> | string
    street?: StringFilter<"Address"> | string
    city?: StringFilter<"Address"> | string
    state?: StringFilter<"Address"> | string
    zipCode?: StringFilter<"Address"> | string
    neighborhood?: StringFilter<"Address"> | string
    users?: UserListRelationFilter
    healthDepartments?: HealthDepartmentListRelationFilter
  }

  export type AddressOrderByWithRelationInput = {
    id?: SortOrder
    street?: SortOrder
    city?: SortOrder
    state?: SortOrder
    zipCode?: SortOrder
    neighborhood?: SortOrder
    users?: UserOrderByRelationAggregateInput
    healthDepartments?: HealthDepartmentOrderByRelationAggregateInput
  }

  export type AddressWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: AddressWhereInput | AddressWhereInput[]
    OR?: AddressWhereInput[]
    NOT?: AddressWhereInput | AddressWhereInput[]
    street?: StringFilter<"Address"> | string
    city?: StringFilter<"Address"> | string
    state?: StringFilter<"Address"> | string
    zipCode?: StringFilter<"Address"> | string
    neighborhood?: StringFilter<"Address"> | string
    users?: UserListRelationFilter
    healthDepartments?: HealthDepartmentListRelationFilter
  }, "id">

  export type AddressOrderByWithAggregationInput = {
    id?: SortOrder
    street?: SortOrder
    city?: SortOrder
    state?: SortOrder
    zipCode?: SortOrder
    neighborhood?: SortOrder
    _count?: AddressCountOrderByAggregateInput
    _max?: AddressMaxOrderByAggregateInput
    _min?: AddressMinOrderByAggregateInput
  }

  export type AddressScalarWhereWithAggregatesInput = {
    AND?: AddressScalarWhereWithAggregatesInput | AddressScalarWhereWithAggregatesInput[]
    OR?: AddressScalarWhereWithAggregatesInput[]
    NOT?: AddressScalarWhereWithAggregatesInput | AddressScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Address"> | string
    street?: StringWithAggregatesFilter<"Address"> | string
    city?: StringWithAggregatesFilter<"Address"> | string
    state?: StringWithAggregatesFilter<"Address"> | string
    zipCode?: StringWithAggregatesFilter<"Address"> | string
    neighborhood?: StringWithAggregatesFilter<"Address"> | string
  }

  export type EmploymentWhereInput = {
    AND?: EmploymentWhereInput | EmploymentWhereInput[]
    OR?: EmploymentWhereInput[]
    NOT?: EmploymentWhereInput | EmploymentWhereInput[]
    id?: StringFilter<"Employment"> | string
    userCpf?: StringFilter<"Employment"> | string
    type?: EnumEmploymentTypeFilter<"Employment"> | $Enums.EmploymentType
    establishmentId?: StringNullableFilter<"Employment"> | string | null
    healthDepartmentId?: StringNullableFilter<"Employment"> | string | null
    role?: StringFilter<"Employment"> | string
    hiredAt?: DateTimeFilter<"Employment"> | Date | string
    firedAt?: DateTimeNullableFilter<"Employment"> | Date | string | null
    isActive?: BoolFilter<"Employment"> | boolean
    createdAt?: DateTimeFilter<"Employment"> | Date | string
    updatedAt?: DateTimeFilter<"Employment"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    establishment?: XOR<EstablishmentNullableScalarRelationFilter, EstablishmentWhereInput> | null
    healthDepartment?: XOR<HealthDepartmentNullableScalarRelationFilter, HealthDepartmentWhereInput> | null
  }

  export type EmploymentOrderByWithRelationInput = {
    id?: SortOrder
    userCpf?: SortOrder
    type?: SortOrder
    establishmentId?: SortOrderInput | SortOrder
    healthDepartmentId?: SortOrderInput | SortOrder
    role?: SortOrder
    hiredAt?: SortOrder
    firedAt?: SortOrderInput | SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    user?: UserOrderByWithRelationInput
    establishment?: EstablishmentOrderByWithRelationInput
    healthDepartment?: HealthDepartmentOrderByWithRelationInput
  }

  export type EmploymentWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: EmploymentWhereInput | EmploymentWhereInput[]
    OR?: EmploymentWhereInput[]
    NOT?: EmploymentWhereInput | EmploymentWhereInput[]
    userCpf?: StringFilter<"Employment"> | string
    type?: EnumEmploymentTypeFilter<"Employment"> | $Enums.EmploymentType
    establishmentId?: StringNullableFilter<"Employment"> | string | null
    healthDepartmentId?: StringNullableFilter<"Employment"> | string | null
    role?: StringFilter<"Employment"> | string
    hiredAt?: DateTimeFilter<"Employment"> | Date | string
    firedAt?: DateTimeNullableFilter<"Employment"> | Date | string | null
    isActive?: BoolFilter<"Employment"> | boolean
    createdAt?: DateTimeFilter<"Employment"> | Date | string
    updatedAt?: DateTimeFilter<"Employment"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    establishment?: XOR<EstablishmentNullableScalarRelationFilter, EstablishmentWhereInput> | null
    healthDepartment?: XOR<HealthDepartmentNullableScalarRelationFilter, HealthDepartmentWhereInput> | null
  }, "id">

  export type EmploymentOrderByWithAggregationInput = {
    id?: SortOrder
    userCpf?: SortOrder
    type?: SortOrder
    establishmentId?: SortOrderInput | SortOrder
    healthDepartmentId?: SortOrderInput | SortOrder
    role?: SortOrder
    hiredAt?: SortOrder
    firedAt?: SortOrderInput | SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: EmploymentCountOrderByAggregateInput
    _max?: EmploymentMaxOrderByAggregateInput
    _min?: EmploymentMinOrderByAggregateInput
  }

  export type EmploymentScalarWhereWithAggregatesInput = {
    AND?: EmploymentScalarWhereWithAggregatesInput | EmploymentScalarWhereWithAggregatesInput[]
    OR?: EmploymentScalarWhereWithAggregatesInput[]
    NOT?: EmploymentScalarWhereWithAggregatesInput | EmploymentScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Employment"> | string
    userCpf?: StringWithAggregatesFilter<"Employment"> | string
    type?: EnumEmploymentTypeWithAggregatesFilter<"Employment"> | $Enums.EmploymentType
    establishmentId?: StringNullableWithAggregatesFilter<"Employment"> | string | null
    healthDepartmentId?: StringNullableWithAggregatesFilter<"Employment"> | string | null
    role?: StringWithAggregatesFilter<"Employment"> | string
    hiredAt?: DateTimeWithAggregatesFilter<"Employment"> | Date | string
    firedAt?: DateTimeNullableWithAggregatesFilter<"Employment"> | Date | string | null
    isActive?: BoolWithAggregatesFilter<"Employment"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"Employment"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Employment"> | Date | string
  }

  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    cpfOrCns?: StringFilter<"User"> | string
    name?: StringFilter<"User"> | string
    password?: StringFilter<"User"> | string
    birthDate?: DateTimeFilter<"User"> | Date | string
    phone?: StringNullableFilter<"User"> | string | null
    email?: StringNullableFilter<"User"> | string | null
    race?: EnumRaceFilter<"User"> | $Enums.Race
    addressId?: StringNullableFilter<"User"> | string | null
    role?: EnumUserRoleEnumFilter<"User"> | $Enums.UserRoleEnum
    address?: XOR<AddressNullableScalarRelationFilter, AddressWhereInput> | null
    proceduresAsPatient?: ProcedureListRelationFilter
    proceduresAsProfessional?: ProcedureListRelationFilter
    proceduresEntered?: ProcedureListRelationFilter
    employments?: EmploymentListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    cpfOrCns?: SortOrder
    name?: SortOrder
    password?: SortOrder
    birthDate?: SortOrder
    phone?: SortOrderInput | SortOrder
    email?: SortOrderInput | SortOrder
    race?: SortOrder
    addressId?: SortOrderInput | SortOrder
    role?: SortOrder
    address?: AddressOrderByWithRelationInput
    proceduresAsPatient?: ProcedureOrderByRelationAggregateInput
    proceduresAsProfessional?: ProcedureOrderByRelationAggregateInput
    proceduresEntered?: ProcedureOrderByRelationAggregateInput
    employments?: EmploymentOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    cpfOrCns?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    name?: StringFilter<"User"> | string
    password?: StringFilter<"User"> | string
    birthDate?: DateTimeFilter<"User"> | Date | string
    phone?: StringNullableFilter<"User"> | string | null
    email?: StringNullableFilter<"User"> | string | null
    race?: EnumRaceFilter<"User"> | $Enums.Race
    addressId?: StringNullableFilter<"User"> | string | null
    role?: EnumUserRoleEnumFilter<"User"> | $Enums.UserRoleEnum
    address?: XOR<AddressNullableScalarRelationFilter, AddressWhereInput> | null
    proceduresAsPatient?: ProcedureListRelationFilter
    proceduresAsProfessional?: ProcedureListRelationFilter
    proceduresEntered?: ProcedureListRelationFilter
    employments?: EmploymentListRelationFilter
  }, "cpfOrCns">

  export type UserOrderByWithAggregationInput = {
    cpfOrCns?: SortOrder
    name?: SortOrder
    password?: SortOrder
    birthDate?: SortOrder
    phone?: SortOrderInput | SortOrder
    email?: SortOrderInput | SortOrder
    race?: SortOrder
    addressId?: SortOrderInput | SortOrder
    role?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    cpfOrCns?: StringWithAggregatesFilter<"User"> | string
    name?: StringWithAggregatesFilter<"User"> | string
    password?: StringWithAggregatesFilter<"User"> | string
    birthDate?: DateTimeWithAggregatesFilter<"User"> | Date | string
    phone?: StringNullableWithAggregatesFilter<"User"> | string | null
    email?: StringNullableWithAggregatesFilter<"User"> | string | null
    race?: EnumRaceWithAggregatesFilter<"User"> | $Enums.Race
    addressId?: StringNullableWithAggregatesFilter<"User"> | string | null
    role?: EnumUserRoleEnumWithAggregatesFilter<"User"> | $Enums.UserRoleEnum
  }

  export type ProcedureWhereInput = {
    AND?: ProcedureWhereInput | ProcedureWhereInput[]
    OR?: ProcedureWhereInput[]
    NOT?: ProcedureWhereInput | ProcedureWhereInput[]
    id?: StringFilter<"Procedure"> | string
    code?: IntFilter<"Procedure"> | number
    date?: DateTimeFilter<"Procedure"> | Date | string
    establishmentId?: StringFilter<"Procedure"> | string
    patientCpf?: StringFilter<"Procedure"> | string
    professionalCpf?: StringFilter<"Procedure"> | string
    enteredByCpf?: StringFilter<"Procedure"> | string
    establishment?: XOR<EstablishmentScalarRelationFilter, EstablishmentWhereInput>
    patient?: XOR<UserScalarRelationFilter, UserWhereInput>
    professional?: XOR<UserScalarRelationFilter, UserWhereInput>
    enteredBy?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type ProcedureOrderByWithRelationInput = {
    id?: SortOrder
    code?: SortOrder
    date?: SortOrder
    establishmentId?: SortOrder
    patientCpf?: SortOrder
    professionalCpf?: SortOrder
    enteredByCpf?: SortOrder
    establishment?: EstablishmentOrderByWithRelationInput
    patient?: UserOrderByWithRelationInput
    professional?: UserOrderByWithRelationInput
    enteredBy?: UserOrderByWithRelationInput
  }

  export type ProcedureWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ProcedureWhereInput | ProcedureWhereInput[]
    OR?: ProcedureWhereInput[]
    NOT?: ProcedureWhereInput | ProcedureWhereInput[]
    code?: IntFilter<"Procedure"> | number
    date?: DateTimeFilter<"Procedure"> | Date | string
    establishmentId?: StringFilter<"Procedure"> | string
    patientCpf?: StringFilter<"Procedure"> | string
    professionalCpf?: StringFilter<"Procedure"> | string
    enteredByCpf?: StringFilter<"Procedure"> | string
    establishment?: XOR<EstablishmentScalarRelationFilter, EstablishmentWhereInput>
    patient?: XOR<UserScalarRelationFilter, UserWhereInput>
    professional?: XOR<UserScalarRelationFilter, UserWhereInput>
    enteredBy?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id">

  export type ProcedureOrderByWithAggregationInput = {
    id?: SortOrder
    code?: SortOrder
    date?: SortOrder
    establishmentId?: SortOrder
    patientCpf?: SortOrder
    professionalCpf?: SortOrder
    enteredByCpf?: SortOrder
    _count?: ProcedureCountOrderByAggregateInput
    _avg?: ProcedureAvgOrderByAggregateInput
    _max?: ProcedureMaxOrderByAggregateInput
    _min?: ProcedureMinOrderByAggregateInput
    _sum?: ProcedureSumOrderByAggregateInput
  }

  export type ProcedureScalarWhereWithAggregatesInput = {
    AND?: ProcedureScalarWhereWithAggregatesInput | ProcedureScalarWhereWithAggregatesInput[]
    OR?: ProcedureScalarWhereWithAggregatesInput[]
    NOT?: ProcedureScalarWhereWithAggregatesInput | ProcedureScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Procedure"> | string
    code?: IntWithAggregatesFilter<"Procedure"> | number
    date?: DateTimeWithAggregatesFilter<"Procedure"> | Date | string
    establishmentId?: StringWithAggregatesFilter<"Procedure"> | string
    patientCpf?: StringWithAggregatesFilter<"Procedure"> | string
    professionalCpf?: StringWithAggregatesFilter<"Procedure"> | string
    enteredByCpf?: StringWithAggregatesFilter<"Procedure"> | string
  }

  export type HealthDepartmentCreateInput = {
    id: string
    name: string
    city: string
    state: string
    address?: AddressCreateNestedOneWithoutHealthDepartmentsInput
    establishments?: EstablishmentCreateNestedManyWithoutHealthDepartmentInput
    employments?: EmploymentCreateNestedManyWithoutHealthDepartmentInput
  }

  export type HealthDepartmentUncheckedCreateInput = {
    id: string
    name: string
    city: string
    state: string
    addressId?: string | null
    establishments?: EstablishmentUncheckedCreateNestedManyWithoutHealthDepartmentInput
    employments?: EmploymentUncheckedCreateNestedManyWithoutHealthDepartmentInput
  }

  export type HealthDepartmentUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    address?: AddressUpdateOneWithoutHealthDepartmentsNestedInput
    establishments?: EstablishmentUpdateManyWithoutHealthDepartmentNestedInput
    employments?: EmploymentUpdateManyWithoutHealthDepartmentNestedInput
  }

  export type HealthDepartmentUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    addressId?: NullableStringFieldUpdateOperationsInput | string | null
    establishments?: EstablishmentUncheckedUpdateManyWithoutHealthDepartmentNestedInput
    employments?: EmploymentUncheckedUpdateManyWithoutHealthDepartmentNestedInput
  }

  export type HealthDepartmentCreateManyInput = {
    id: string
    name: string
    city: string
    state: string
    addressId?: string | null
  }

  export type HealthDepartmentUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
  }

  export type HealthDepartmentUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    addressId?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type EstablishmentCreateInput = {
    id: string
    name: string
    healthDepartment?: HealthDepartmentCreateNestedOneWithoutEstablishmentsInput
    procedures?: ProcedureCreateNestedManyWithoutEstablishmentInput
    employments?: EmploymentCreateNestedManyWithoutEstablishmentInput
  }

  export type EstablishmentUncheckedCreateInput = {
    id: string
    name: string
    healthDepartmentId?: string | null
    procedures?: ProcedureUncheckedCreateNestedManyWithoutEstablishmentInput
    employments?: EmploymentUncheckedCreateNestedManyWithoutEstablishmentInput
  }

  export type EstablishmentUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    healthDepartment?: HealthDepartmentUpdateOneWithoutEstablishmentsNestedInput
    procedures?: ProcedureUpdateManyWithoutEstablishmentNestedInput
    employments?: EmploymentUpdateManyWithoutEstablishmentNestedInput
  }

  export type EstablishmentUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    healthDepartmentId?: NullableStringFieldUpdateOperationsInput | string | null
    procedures?: ProcedureUncheckedUpdateManyWithoutEstablishmentNestedInput
    employments?: EmploymentUncheckedUpdateManyWithoutEstablishmentNestedInput
  }

  export type EstablishmentCreateManyInput = {
    id: string
    name: string
    healthDepartmentId?: string | null
  }

  export type EstablishmentUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
  }

  export type EstablishmentUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    healthDepartmentId?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type AddressCreateInput = {
    id?: string
    street: string
    city: string
    state: string
    zipCode: string
    neighborhood: string
    users?: UserCreateNestedManyWithoutAddressInput
    healthDepartments?: HealthDepartmentCreateNestedManyWithoutAddressInput
  }

  export type AddressUncheckedCreateInput = {
    id?: string
    street: string
    city: string
    state: string
    zipCode: string
    neighborhood: string
    users?: UserUncheckedCreateNestedManyWithoutAddressInput
    healthDepartments?: HealthDepartmentUncheckedCreateNestedManyWithoutAddressInput
  }

  export type AddressUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    street?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    zipCode?: StringFieldUpdateOperationsInput | string
    neighborhood?: StringFieldUpdateOperationsInput | string
    users?: UserUpdateManyWithoutAddressNestedInput
    healthDepartments?: HealthDepartmentUpdateManyWithoutAddressNestedInput
  }

  export type AddressUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    street?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    zipCode?: StringFieldUpdateOperationsInput | string
    neighborhood?: StringFieldUpdateOperationsInput | string
    users?: UserUncheckedUpdateManyWithoutAddressNestedInput
    healthDepartments?: HealthDepartmentUncheckedUpdateManyWithoutAddressNestedInput
  }

  export type AddressCreateManyInput = {
    id?: string
    street: string
    city: string
    state: string
    zipCode: string
    neighborhood: string
  }

  export type AddressUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    street?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    zipCode?: StringFieldUpdateOperationsInput | string
    neighborhood?: StringFieldUpdateOperationsInput | string
  }

  export type AddressUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    street?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    zipCode?: StringFieldUpdateOperationsInput | string
    neighborhood?: StringFieldUpdateOperationsInput | string
  }

  export type EmploymentCreateInput = {
    id?: string
    type: $Enums.EmploymentType
    role: string
    hiredAt: Date | string
    firedAt?: Date | string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutEmploymentsInput
    establishment?: EstablishmentCreateNestedOneWithoutEmploymentsInput
    healthDepartment?: HealthDepartmentCreateNestedOneWithoutEmploymentsInput
  }

  export type EmploymentUncheckedCreateInput = {
    id?: string
    userCpf: string
    type: $Enums.EmploymentType
    establishmentId?: string | null
    healthDepartmentId?: string | null
    role: string
    hiredAt: Date | string
    firedAt?: Date | string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type EmploymentUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumEmploymentTypeFieldUpdateOperationsInput | $Enums.EmploymentType
    role?: StringFieldUpdateOperationsInput | string
    hiredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    firedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutEmploymentsNestedInput
    establishment?: EstablishmentUpdateOneWithoutEmploymentsNestedInput
    healthDepartment?: HealthDepartmentUpdateOneWithoutEmploymentsNestedInput
  }

  export type EmploymentUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userCpf?: StringFieldUpdateOperationsInput | string
    type?: EnumEmploymentTypeFieldUpdateOperationsInput | $Enums.EmploymentType
    establishmentId?: NullableStringFieldUpdateOperationsInput | string | null
    healthDepartmentId?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    hiredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    firedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EmploymentCreateManyInput = {
    id?: string
    userCpf: string
    type: $Enums.EmploymentType
    establishmentId?: string | null
    healthDepartmentId?: string | null
    role: string
    hiredAt: Date | string
    firedAt?: Date | string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type EmploymentUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumEmploymentTypeFieldUpdateOperationsInput | $Enums.EmploymentType
    role?: StringFieldUpdateOperationsInput | string
    hiredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    firedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EmploymentUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userCpf?: StringFieldUpdateOperationsInput | string
    type?: EnumEmploymentTypeFieldUpdateOperationsInput | $Enums.EmploymentType
    establishmentId?: NullableStringFieldUpdateOperationsInput | string | null
    healthDepartmentId?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    hiredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    firedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserCreateInput = {
    cpfOrCns: string
    name: string
    password: string
    birthDate: Date | string
    phone?: string | null
    email?: string | null
    race: $Enums.Race
    role: $Enums.UserRoleEnum
    address?: AddressCreateNestedOneWithoutUsersInput
    proceduresAsPatient?: ProcedureCreateNestedManyWithoutPatientInput
    proceduresAsProfessional?: ProcedureCreateNestedManyWithoutProfessionalInput
    proceduresEntered?: ProcedureCreateNestedManyWithoutEnteredByInput
    employments?: EmploymentCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateInput = {
    cpfOrCns: string
    name: string
    password: string
    birthDate: Date | string
    phone?: string | null
    email?: string | null
    race: $Enums.Race
    addressId?: string | null
    role: $Enums.UserRoleEnum
    proceduresAsPatient?: ProcedureUncheckedCreateNestedManyWithoutPatientInput
    proceduresAsProfessional?: ProcedureUncheckedCreateNestedManyWithoutProfessionalInput
    proceduresEntered?: ProcedureUncheckedCreateNestedManyWithoutEnteredByInput
    employments?: EmploymentUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserUpdateInput = {
    cpfOrCns?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    birthDate?: DateTimeFieldUpdateOperationsInput | Date | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    race?: EnumRaceFieldUpdateOperationsInput | $Enums.Race
    role?: EnumUserRoleEnumFieldUpdateOperationsInput | $Enums.UserRoleEnum
    address?: AddressUpdateOneWithoutUsersNestedInput
    proceduresAsPatient?: ProcedureUpdateManyWithoutPatientNestedInput
    proceduresAsProfessional?: ProcedureUpdateManyWithoutProfessionalNestedInput
    proceduresEntered?: ProcedureUpdateManyWithoutEnteredByNestedInput
    employments?: EmploymentUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateInput = {
    cpfOrCns?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    birthDate?: DateTimeFieldUpdateOperationsInput | Date | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    race?: EnumRaceFieldUpdateOperationsInput | $Enums.Race
    addressId?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleEnumFieldUpdateOperationsInput | $Enums.UserRoleEnum
    proceduresAsPatient?: ProcedureUncheckedUpdateManyWithoutPatientNestedInput
    proceduresAsProfessional?: ProcedureUncheckedUpdateManyWithoutProfessionalNestedInput
    proceduresEntered?: ProcedureUncheckedUpdateManyWithoutEnteredByNestedInput
    employments?: EmploymentUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateManyInput = {
    cpfOrCns: string
    name: string
    password: string
    birthDate: Date | string
    phone?: string | null
    email?: string | null
    race: $Enums.Race
    addressId?: string | null
    role: $Enums.UserRoleEnum
  }

  export type UserUpdateManyMutationInput = {
    cpfOrCns?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    birthDate?: DateTimeFieldUpdateOperationsInput | Date | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    race?: EnumRaceFieldUpdateOperationsInput | $Enums.Race
    role?: EnumUserRoleEnumFieldUpdateOperationsInput | $Enums.UserRoleEnum
  }

  export type UserUncheckedUpdateManyInput = {
    cpfOrCns?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    birthDate?: DateTimeFieldUpdateOperationsInput | Date | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    race?: EnumRaceFieldUpdateOperationsInput | $Enums.Race
    addressId?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleEnumFieldUpdateOperationsInput | $Enums.UserRoleEnum
  }

  export type ProcedureCreateInput = {
    id?: string
    code: number
    date: Date | string
    establishment: EstablishmentCreateNestedOneWithoutProceduresInput
    patient: UserCreateNestedOneWithoutProceduresAsPatientInput
    professional: UserCreateNestedOneWithoutProceduresAsProfessionalInput
    enteredBy: UserCreateNestedOneWithoutProceduresEnteredInput
  }

  export type ProcedureUncheckedCreateInput = {
    id?: string
    code: number
    date: Date | string
    establishmentId: string
    patientCpf: string
    professionalCpf: string
    enteredByCpf: string
  }

  export type ProcedureUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    establishment?: EstablishmentUpdateOneRequiredWithoutProceduresNestedInput
    patient?: UserUpdateOneRequiredWithoutProceduresAsPatientNestedInput
    professional?: UserUpdateOneRequiredWithoutProceduresAsProfessionalNestedInput
    enteredBy?: UserUpdateOneRequiredWithoutProceduresEnteredNestedInput
  }

  export type ProcedureUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    establishmentId?: StringFieldUpdateOperationsInput | string
    patientCpf?: StringFieldUpdateOperationsInput | string
    professionalCpf?: StringFieldUpdateOperationsInput | string
    enteredByCpf?: StringFieldUpdateOperationsInput | string
  }

  export type ProcedureCreateManyInput = {
    id?: string
    code: number
    date: Date | string
    establishmentId: string
    patientCpf: string
    professionalCpf: string
    enteredByCpf: string
  }

  export type ProcedureUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProcedureUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    establishmentId?: StringFieldUpdateOperationsInput | string
    patientCpf?: StringFieldUpdateOperationsInput | string
    professionalCpf?: StringFieldUpdateOperationsInput | string
    enteredByCpf?: StringFieldUpdateOperationsInput | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type AddressNullableScalarRelationFilter = {
    is?: AddressWhereInput | null
    isNot?: AddressWhereInput | null
  }

  export type EstablishmentListRelationFilter = {
    every?: EstablishmentWhereInput
    some?: EstablishmentWhereInput
    none?: EstablishmentWhereInput
  }

  export type EmploymentListRelationFilter = {
    every?: EmploymentWhereInput
    some?: EmploymentWhereInput
    none?: EmploymentWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type EstablishmentOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type EmploymentOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type HealthDepartmentCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    city?: SortOrder
    state?: SortOrder
    addressId?: SortOrder
  }

  export type HealthDepartmentMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    city?: SortOrder
    state?: SortOrder
    addressId?: SortOrder
  }

  export type HealthDepartmentMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    city?: SortOrder
    state?: SortOrder
    addressId?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type HealthDepartmentNullableScalarRelationFilter = {
    is?: HealthDepartmentWhereInput | null
    isNot?: HealthDepartmentWhereInput | null
  }

  export type ProcedureListRelationFilter = {
    every?: ProcedureWhereInput
    some?: ProcedureWhereInput
    none?: ProcedureWhereInput
  }

  export type ProcedureOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type EstablishmentCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    healthDepartmentId?: SortOrder
  }

  export type EstablishmentMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    healthDepartmentId?: SortOrder
  }

  export type EstablishmentMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    healthDepartmentId?: SortOrder
  }

  export type UserListRelationFilter = {
    every?: UserWhereInput
    some?: UserWhereInput
    none?: UserWhereInput
  }

  export type HealthDepartmentListRelationFilter = {
    every?: HealthDepartmentWhereInput
    some?: HealthDepartmentWhereInput
    none?: HealthDepartmentWhereInput
  }

  export type UserOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type HealthDepartmentOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AddressCountOrderByAggregateInput = {
    id?: SortOrder
    street?: SortOrder
    city?: SortOrder
    state?: SortOrder
    zipCode?: SortOrder
    neighborhood?: SortOrder
  }

  export type AddressMaxOrderByAggregateInput = {
    id?: SortOrder
    street?: SortOrder
    city?: SortOrder
    state?: SortOrder
    zipCode?: SortOrder
    neighborhood?: SortOrder
  }

  export type AddressMinOrderByAggregateInput = {
    id?: SortOrder
    street?: SortOrder
    city?: SortOrder
    state?: SortOrder
    zipCode?: SortOrder
    neighborhood?: SortOrder
  }

  export type EnumEmploymentTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.EmploymentType | EnumEmploymentTypeFieldRefInput<$PrismaModel>
    in?: $Enums.EmploymentType[] | ListEnumEmploymentTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.EmploymentType[] | ListEnumEmploymentTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumEmploymentTypeFilter<$PrismaModel> | $Enums.EmploymentType
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type UserScalarRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type EstablishmentNullableScalarRelationFilter = {
    is?: EstablishmentWhereInput | null
    isNot?: EstablishmentWhereInput | null
  }

  export type EmploymentCountOrderByAggregateInput = {
    id?: SortOrder
    userCpf?: SortOrder
    type?: SortOrder
    establishmentId?: SortOrder
    healthDepartmentId?: SortOrder
    role?: SortOrder
    hiredAt?: SortOrder
    firedAt?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type EmploymentMaxOrderByAggregateInput = {
    id?: SortOrder
    userCpf?: SortOrder
    type?: SortOrder
    establishmentId?: SortOrder
    healthDepartmentId?: SortOrder
    role?: SortOrder
    hiredAt?: SortOrder
    firedAt?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type EmploymentMinOrderByAggregateInput = {
    id?: SortOrder
    userCpf?: SortOrder
    type?: SortOrder
    establishmentId?: SortOrder
    healthDepartmentId?: SortOrder
    role?: SortOrder
    hiredAt?: SortOrder
    firedAt?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type EnumEmploymentTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.EmploymentType | EnumEmploymentTypeFieldRefInput<$PrismaModel>
    in?: $Enums.EmploymentType[] | ListEnumEmploymentTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.EmploymentType[] | ListEnumEmploymentTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumEmploymentTypeWithAggregatesFilter<$PrismaModel> | $Enums.EmploymentType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumEmploymentTypeFilter<$PrismaModel>
    _max?: NestedEnumEmploymentTypeFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type EnumRaceFilter<$PrismaModel = never> = {
    equals?: $Enums.Race | EnumRaceFieldRefInput<$PrismaModel>
    in?: $Enums.Race[] | ListEnumRaceFieldRefInput<$PrismaModel>
    notIn?: $Enums.Race[] | ListEnumRaceFieldRefInput<$PrismaModel>
    not?: NestedEnumRaceFilter<$PrismaModel> | $Enums.Race
  }

  export type EnumUserRoleEnumFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRoleEnum | EnumUserRoleEnumFieldRefInput<$PrismaModel>
    in?: $Enums.UserRoleEnum[] | ListEnumUserRoleEnumFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRoleEnum[] | ListEnumUserRoleEnumFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleEnumFilter<$PrismaModel> | $Enums.UserRoleEnum
  }

  export type UserCountOrderByAggregateInput = {
    cpfOrCns?: SortOrder
    name?: SortOrder
    password?: SortOrder
    birthDate?: SortOrder
    phone?: SortOrder
    email?: SortOrder
    race?: SortOrder
    addressId?: SortOrder
    role?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    cpfOrCns?: SortOrder
    name?: SortOrder
    password?: SortOrder
    birthDate?: SortOrder
    phone?: SortOrder
    email?: SortOrder
    race?: SortOrder
    addressId?: SortOrder
    role?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    cpfOrCns?: SortOrder
    name?: SortOrder
    password?: SortOrder
    birthDate?: SortOrder
    phone?: SortOrder
    email?: SortOrder
    race?: SortOrder
    addressId?: SortOrder
    role?: SortOrder
  }

  export type EnumRaceWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Race | EnumRaceFieldRefInput<$PrismaModel>
    in?: $Enums.Race[] | ListEnumRaceFieldRefInput<$PrismaModel>
    notIn?: $Enums.Race[] | ListEnumRaceFieldRefInput<$PrismaModel>
    not?: NestedEnumRaceWithAggregatesFilter<$PrismaModel> | $Enums.Race
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRaceFilter<$PrismaModel>
    _max?: NestedEnumRaceFilter<$PrismaModel>
  }

  export type EnumUserRoleEnumWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRoleEnum | EnumUserRoleEnumFieldRefInput<$PrismaModel>
    in?: $Enums.UserRoleEnum[] | ListEnumUserRoleEnumFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRoleEnum[] | ListEnumUserRoleEnumFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleEnumWithAggregatesFilter<$PrismaModel> | $Enums.UserRoleEnum
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumUserRoleEnumFilter<$PrismaModel>
    _max?: NestedEnumUserRoleEnumFilter<$PrismaModel>
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type EstablishmentScalarRelationFilter = {
    is?: EstablishmentWhereInput
    isNot?: EstablishmentWhereInput
  }

  export type ProcedureCountOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    date?: SortOrder
    establishmentId?: SortOrder
    patientCpf?: SortOrder
    professionalCpf?: SortOrder
    enteredByCpf?: SortOrder
  }

  export type ProcedureAvgOrderByAggregateInput = {
    code?: SortOrder
  }

  export type ProcedureMaxOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    date?: SortOrder
    establishmentId?: SortOrder
    patientCpf?: SortOrder
    professionalCpf?: SortOrder
    enteredByCpf?: SortOrder
  }

  export type ProcedureMinOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    date?: SortOrder
    establishmentId?: SortOrder
    patientCpf?: SortOrder
    professionalCpf?: SortOrder
    enteredByCpf?: SortOrder
  }

  export type ProcedureSumOrderByAggregateInput = {
    code?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type AddressCreateNestedOneWithoutHealthDepartmentsInput = {
    create?: XOR<AddressCreateWithoutHealthDepartmentsInput, AddressUncheckedCreateWithoutHealthDepartmentsInput>
    connectOrCreate?: AddressCreateOrConnectWithoutHealthDepartmentsInput
    connect?: AddressWhereUniqueInput
  }

  export type EstablishmentCreateNestedManyWithoutHealthDepartmentInput = {
    create?: XOR<EstablishmentCreateWithoutHealthDepartmentInput, EstablishmentUncheckedCreateWithoutHealthDepartmentInput> | EstablishmentCreateWithoutHealthDepartmentInput[] | EstablishmentUncheckedCreateWithoutHealthDepartmentInput[]
    connectOrCreate?: EstablishmentCreateOrConnectWithoutHealthDepartmentInput | EstablishmentCreateOrConnectWithoutHealthDepartmentInput[]
    createMany?: EstablishmentCreateManyHealthDepartmentInputEnvelope
    connect?: EstablishmentWhereUniqueInput | EstablishmentWhereUniqueInput[]
  }

  export type EmploymentCreateNestedManyWithoutHealthDepartmentInput = {
    create?: XOR<EmploymentCreateWithoutHealthDepartmentInput, EmploymentUncheckedCreateWithoutHealthDepartmentInput> | EmploymentCreateWithoutHealthDepartmentInput[] | EmploymentUncheckedCreateWithoutHealthDepartmentInput[]
    connectOrCreate?: EmploymentCreateOrConnectWithoutHealthDepartmentInput | EmploymentCreateOrConnectWithoutHealthDepartmentInput[]
    createMany?: EmploymentCreateManyHealthDepartmentInputEnvelope
    connect?: EmploymentWhereUniqueInput | EmploymentWhereUniqueInput[]
  }

  export type EstablishmentUncheckedCreateNestedManyWithoutHealthDepartmentInput = {
    create?: XOR<EstablishmentCreateWithoutHealthDepartmentInput, EstablishmentUncheckedCreateWithoutHealthDepartmentInput> | EstablishmentCreateWithoutHealthDepartmentInput[] | EstablishmentUncheckedCreateWithoutHealthDepartmentInput[]
    connectOrCreate?: EstablishmentCreateOrConnectWithoutHealthDepartmentInput | EstablishmentCreateOrConnectWithoutHealthDepartmentInput[]
    createMany?: EstablishmentCreateManyHealthDepartmentInputEnvelope
    connect?: EstablishmentWhereUniqueInput | EstablishmentWhereUniqueInput[]
  }

  export type EmploymentUncheckedCreateNestedManyWithoutHealthDepartmentInput = {
    create?: XOR<EmploymentCreateWithoutHealthDepartmentInput, EmploymentUncheckedCreateWithoutHealthDepartmentInput> | EmploymentCreateWithoutHealthDepartmentInput[] | EmploymentUncheckedCreateWithoutHealthDepartmentInput[]
    connectOrCreate?: EmploymentCreateOrConnectWithoutHealthDepartmentInput | EmploymentCreateOrConnectWithoutHealthDepartmentInput[]
    createMany?: EmploymentCreateManyHealthDepartmentInputEnvelope
    connect?: EmploymentWhereUniqueInput | EmploymentWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type AddressUpdateOneWithoutHealthDepartmentsNestedInput = {
    create?: XOR<AddressCreateWithoutHealthDepartmentsInput, AddressUncheckedCreateWithoutHealthDepartmentsInput>
    connectOrCreate?: AddressCreateOrConnectWithoutHealthDepartmentsInput
    upsert?: AddressUpsertWithoutHealthDepartmentsInput
    disconnect?: AddressWhereInput | boolean
    delete?: AddressWhereInput | boolean
    connect?: AddressWhereUniqueInput
    update?: XOR<XOR<AddressUpdateToOneWithWhereWithoutHealthDepartmentsInput, AddressUpdateWithoutHealthDepartmentsInput>, AddressUncheckedUpdateWithoutHealthDepartmentsInput>
  }

  export type EstablishmentUpdateManyWithoutHealthDepartmentNestedInput = {
    create?: XOR<EstablishmentCreateWithoutHealthDepartmentInput, EstablishmentUncheckedCreateWithoutHealthDepartmentInput> | EstablishmentCreateWithoutHealthDepartmentInput[] | EstablishmentUncheckedCreateWithoutHealthDepartmentInput[]
    connectOrCreate?: EstablishmentCreateOrConnectWithoutHealthDepartmentInput | EstablishmentCreateOrConnectWithoutHealthDepartmentInput[]
    upsert?: EstablishmentUpsertWithWhereUniqueWithoutHealthDepartmentInput | EstablishmentUpsertWithWhereUniqueWithoutHealthDepartmentInput[]
    createMany?: EstablishmentCreateManyHealthDepartmentInputEnvelope
    set?: EstablishmentWhereUniqueInput | EstablishmentWhereUniqueInput[]
    disconnect?: EstablishmentWhereUniqueInput | EstablishmentWhereUniqueInput[]
    delete?: EstablishmentWhereUniqueInput | EstablishmentWhereUniqueInput[]
    connect?: EstablishmentWhereUniqueInput | EstablishmentWhereUniqueInput[]
    update?: EstablishmentUpdateWithWhereUniqueWithoutHealthDepartmentInput | EstablishmentUpdateWithWhereUniqueWithoutHealthDepartmentInput[]
    updateMany?: EstablishmentUpdateManyWithWhereWithoutHealthDepartmentInput | EstablishmentUpdateManyWithWhereWithoutHealthDepartmentInput[]
    deleteMany?: EstablishmentScalarWhereInput | EstablishmentScalarWhereInput[]
  }

  export type EmploymentUpdateManyWithoutHealthDepartmentNestedInput = {
    create?: XOR<EmploymentCreateWithoutHealthDepartmentInput, EmploymentUncheckedCreateWithoutHealthDepartmentInput> | EmploymentCreateWithoutHealthDepartmentInput[] | EmploymentUncheckedCreateWithoutHealthDepartmentInput[]
    connectOrCreate?: EmploymentCreateOrConnectWithoutHealthDepartmentInput | EmploymentCreateOrConnectWithoutHealthDepartmentInput[]
    upsert?: EmploymentUpsertWithWhereUniqueWithoutHealthDepartmentInput | EmploymentUpsertWithWhereUniqueWithoutHealthDepartmentInput[]
    createMany?: EmploymentCreateManyHealthDepartmentInputEnvelope
    set?: EmploymentWhereUniqueInput | EmploymentWhereUniqueInput[]
    disconnect?: EmploymentWhereUniqueInput | EmploymentWhereUniqueInput[]
    delete?: EmploymentWhereUniqueInput | EmploymentWhereUniqueInput[]
    connect?: EmploymentWhereUniqueInput | EmploymentWhereUniqueInput[]
    update?: EmploymentUpdateWithWhereUniqueWithoutHealthDepartmentInput | EmploymentUpdateWithWhereUniqueWithoutHealthDepartmentInput[]
    updateMany?: EmploymentUpdateManyWithWhereWithoutHealthDepartmentInput | EmploymentUpdateManyWithWhereWithoutHealthDepartmentInput[]
    deleteMany?: EmploymentScalarWhereInput | EmploymentScalarWhereInput[]
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type EstablishmentUncheckedUpdateManyWithoutHealthDepartmentNestedInput = {
    create?: XOR<EstablishmentCreateWithoutHealthDepartmentInput, EstablishmentUncheckedCreateWithoutHealthDepartmentInput> | EstablishmentCreateWithoutHealthDepartmentInput[] | EstablishmentUncheckedCreateWithoutHealthDepartmentInput[]
    connectOrCreate?: EstablishmentCreateOrConnectWithoutHealthDepartmentInput | EstablishmentCreateOrConnectWithoutHealthDepartmentInput[]
    upsert?: EstablishmentUpsertWithWhereUniqueWithoutHealthDepartmentInput | EstablishmentUpsertWithWhereUniqueWithoutHealthDepartmentInput[]
    createMany?: EstablishmentCreateManyHealthDepartmentInputEnvelope
    set?: EstablishmentWhereUniqueInput | EstablishmentWhereUniqueInput[]
    disconnect?: EstablishmentWhereUniqueInput | EstablishmentWhereUniqueInput[]
    delete?: EstablishmentWhereUniqueInput | EstablishmentWhereUniqueInput[]
    connect?: EstablishmentWhereUniqueInput | EstablishmentWhereUniqueInput[]
    update?: EstablishmentUpdateWithWhereUniqueWithoutHealthDepartmentInput | EstablishmentUpdateWithWhereUniqueWithoutHealthDepartmentInput[]
    updateMany?: EstablishmentUpdateManyWithWhereWithoutHealthDepartmentInput | EstablishmentUpdateManyWithWhereWithoutHealthDepartmentInput[]
    deleteMany?: EstablishmentScalarWhereInput | EstablishmentScalarWhereInput[]
  }

  export type EmploymentUncheckedUpdateManyWithoutHealthDepartmentNestedInput = {
    create?: XOR<EmploymentCreateWithoutHealthDepartmentInput, EmploymentUncheckedCreateWithoutHealthDepartmentInput> | EmploymentCreateWithoutHealthDepartmentInput[] | EmploymentUncheckedCreateWithoutHealthDepartmentInput[]
    connectOrCreate?: EmploymentCreateOrConnectWithoutHealthDepartmentInput | EmploymentCreateOrConnectWithoutHealthDepartmentInput[]
    upsert?: EmploymentUpsertWithWhereUniqueWithoutHealthDepartmentInput | EmploymentUpsertWithWhereUniqueWithoutHealthDepartmentInput[]
    createMany?: EmploymentCreateManyHealthDepartmentInputEnvelope
    set?: EmploymentWhereUniqueInput | EmploymentWhereUniqueInput[]
    disconnect?: EmploymentWhereUniqueInput | EmploymentWhereUniqueInput[]
    delete?: EmploymentWhereUniqueInput | EmploymentWhereUniqueInput[]
    connect?: EmploymentWhereUniqueInput | EmploymentWhereUniqueInput[]
    update?: EmploymentUpdateWithWhereUniqueWithoutHealthDepartmentInput | EmploymentUpdateWithWhereUniqueWithoutHealthDepartmentInput[]
    updateMany?: EmploymentUpdateManyWithWhereWithoutHealthDepartmentInput | EmploymentUpdateManyWithWhereWithoutHealthDepartmentInput[]
    deleteMany?: EmploymentScalarWhereInput | EmploymentScalarWhereInput[]
  }

  export type HealthDepartmentCreateNestedOneWithoutEstablishmentsInput = {
    create?: XOR<HealthDepartmentCreateWithoutEstablishmentsInput, HealthDepartmentUncheckedCreateWithoutEstablishmentsInput>
    connectOrCreate?: HealthDepartmentCreateOrConnectWithoutEstablishmentsInput
    connect?: HealthDepartmentWhereUniqueInput
  }

  export type ProcedureCreateNestedManyWithoutEstablishmentInput = {
    create?: XOR<ProcedureCreateWithoutEstablishmentInput, ProcedureUncheckedCreateWithoutEstablishmentInput> | ProcedureCreateWithoutEstablishmentInput[] | ProcedureUncheckedCreateWithoutEstablishmentInput[]
    connectOrCreate?: ProcedureCreateOrConnectWithoutEstablishmentInput | ProcedureCreateOrConnectWithoutEstablishmentInput[]
    createMany?: ProcedureCreateManyEstablishmentInputEnvelope
    connect?: ProcedureWhereUniqueInput | ProcedureWhereUniqueInput[]
  }

  export type EmploymentCreateNestedManyWithoutEstablishmentInput = {
    create?: XOR<EmploymentCreateWithoutEstablishmentInput, EmploymentUncheckedCreateWithoutEstablishmentInput> | EmploymentCreateWithoutEstablishmentInput[] | EmploymentUncheckedCreateWithoutEstablishmentInput[]
    connectOrCreate?: EmploymentCreateOrConnectWithoutEstablishmentInput | EmploymentCreateOrConnectWithoutEstablishmentInput[]
    createMany?: EmploymentCreateManyEstablishmentInputEnvelope
    connect?: EmploymentWhereUniqueInput | EmploymentWhereUniqueInput[]
  }

  export type ProcedureUncheckedCreateNestedManyWithoutEstablishmentInput = {
    create?: XOR<ProcedureCreateWithoutEstablishmentInput, ProcedureUncheckedCreateWithoutEstablishmentInput> | ProcedureCreateWithoutEstablishmentInput[] | ProcedureUncheckedCreateWithoutEstablishmentInput[]
    connectOrCreate?: ProcedureCreateOrConnectWithoutEstablishmentInput | ProcedureCreateOrConnectWithoutEstablishmentInput[]
    createMany?: ProcedureCreateManyEstablishmentInputEnvelope
    connect?: ProcedureWhereUniqueInput | ProcedureWhereUniqueInput[]
  }

  export type EmploymentUncheckedCreateNestedManyWithoutEstablishmentInput = {
    create?: XOR<EmploymentCreateWithoutEstablishmentInput, EmploymentUncheckedCreateWithoutEstablishmentInput> | EmploymentCreateWithoutEstablishmentInput[] | EmploymentUncheckedCreateWithoutEstablishmentInput[]
    connectOrCreate?: EmploymentCreateOrConnectWithoutEstablishmentInput | EmploymentCreateOrConnectWithoutEstablishmentInput[]
    createMany?: EmploymentCreateManyEstablishmentInputEnvelope
    connect?: EmploymentWhereUniqueInput | EmploymentWhereUniqueInput[]
  }

  export type HealthDepartmentUpdateOneWithoutEstablishmentsNestedInput = {
    create?: XOR<HealthDepartmentCreateWithoutEstablishmentsInput, HealthDepartmentUncheckedCreateWithoutEstablishmentsInput>
    connectOrCreate?: HealthDepartmentCreateOrConnectWithoutEstablishmentsInput
    upsert?: HealthDepartmentUpsertWithoutEstablishmentsInput
    disconnect?: HealthDepartmentWhereInput | boolean
    delete?: HealthDepartmentWhereInput | boolean
    connect?: HealthDepartmentWhereUniqueInput
    update?: XOR<XOR<HealthDepartmentUpdateToOneWithWhereWithoutEstablishmentsInput, HealthDepartmentUpdateWithoutEstablishmentsInput>, HealthDepartmentUncheckedUpdateWithoutEstablishmentsInput>
  }

  export type ProcedureUpdateManyWithoutEstablishmentNestedInput = {
    create?: XOR<ProcedureCreateWithoutEstablishmentInput, ProcedureUncheckedCreateWithoutEstablishmentInput> | ProcedureCreateWithoutEstablishmentInput[] | ProcedureUncheckedCreateWithoutEstablishmentInput[]
    connectOrCreate?: ProcedureCreateOrConnectWithoutEstablishmentInput | ProcedureCreateOrConnectWithoutEstablishmentInput[]
    upsert?: ProcedureUpsertWithWhereUniqueWithoutEstablishmentInput | ProcedureUpsertWithWhereUniqueWithoutEstablishmentInput[]
    createMany?: ProcedureCreateManyEstablishmentInputEnvelope
    set?: ProcedureWhereUniqueInput | ProcedureWhereUniqueInput[]
    disconnect?: ProcedureWhereUniqueInput | ProcedureWhereUniqueInput[]
    delete?: ProcedureWhereUniqueInput | ProcedureWhereUniqueInput[]
    connect?: ProcedureWhereUniqueInput | ProcedureWhereUniqueInput[]
    update?: ProcedureUpdateWithWhereUniqueWithoutEstablishmentInput | ProcedureUpdateWithWhereUniqueWithoutEstablishmentInput[]
    updateMany?: ProcedureUpdateManyWithWhereWithoutEstablishmentInput | ProcedureUpdateManyWithWhereWithoutEstablishmentInput[]
    deleteMany?: ProcedureScalarWhereInput | ProcedureScalarWhereInput[]
  }

  export type EmploymentUpdateManyWithoutEstablishmentNestedInput = {
    create?: XOR<EmploymentCreateWithoutEstablishmentInput, EmploymentUncheckedCreateWithoutEstablishmentInput> | EmploymentCreateWithoutEstablishmentInput[] | EmploymentUncheckedCreateWithoutEstablishmentInput[]
    connectOrCreate?: EmploymentCreateOrConnectWithoutEstablishmentInput | EmploymentCreateOrConnectWithoutEstablishmentInput[]
    upsert?: EmploymentUpsertWithWhereUniqueWithoutEstablishmentInput | EmploymentUpsertWithWhereUniqueWithoutEstablishmentInput[]
    createMany?: EmploymentCreateManyEstablishmentInputEnvelope
    set?: EmploymentWhereUniqueInput | EmploymentWhereUniqueInput[]
    disconnect?: EmploymentWhereUniqueInput | EmploymentWhereUniqueInput[]
    delete?: EmploymentWhereUniqueInput | EmploymentWhereUniqueInput[]
    connect?: EmploymentWhereUniqueInput | EmploymentWhereUniqueInput[]
    update?: EmploymentUpdateWithWhereUniqueWithoutEstablishmentInput | EmploymentUpdateWithWhereUniqueWithoutEstablishmentInput[]
    updateMany?: EmploymentUpdateManyWithWhereWithoutEstablishmentInput | EmploymentUpdateManyWithWhereWithoutEstablishmentInput[]
    deleteMany?: EmploymentScalarWhereInput | EmploymentScalarWhereInput[]
  }

  export type ProcedureUncheckedUpdateManyWithoutEstablishmentNestedInput = {
    create?: XOR<ProcedureCreateWithoutEstablishmentInput, ProcedureUncheckedCreateWithoutEstablishmentInput> | ProcedureCreateWithoutEstablishmentInput[] | ProcedureUncheckedCreateWithoutEstablishmentInput[]
    connectOrCreate?: ProcedureCreateOrConnectWithoutEstablishmentInput | ProcedureCreateOrConnectWithoutEstablishmentInput[]
    upsert?: ProcedureUpsertWithWhereUniqueWithoutEstablishmentInput | ProcedureUpsertWithWhereUniqueWithoutEstablishmentInput[]
    createMany?: ProcedureCreateManyEstablishmentInputEnvelope
    set?: ProcedureWhereUniqueInput | ProcedureWhereUniqueInput[]
    disconnect?: ProcedureWhereUniqueInput | ProcedureWhereUniqueInput[]
    delete?: ProcedureWhereUniqueInput | ProcedureWhereUniqueInput[]
    connect?: ProcedureWhereUniqueInput | ProcedureWhereUniqueInput[]
    update?: ProcedureUpdateWithWhereUniqueWithoutEstablishmentInput | ProcedureUpdateWithWhereUniqueWithoutEstablishmentInput[]
    updateMany?: ProcedureUpdateManyWithWhereWithoutEstablishmentInput | ProcedureUpdateManyWithWhereWithoutEstablishmentInput[]
    deleteMany?: ProcedureScalarWhereInput | ProcedureScalarWhereInput[]
  }

  export type EmploymentUncheckedUpdateManyWithoutEstablishmentNestedInput = {
    create?: XOR<EmploymentCreateWithoutEstablishmentInput, EmploymentUncheckedCreateWithoutEstablishmentInput> | EmploymentCreateWithoutEstablishmentInput[] | EmploymentUncheckedCreateWithoutEstablishmentInput[]
    connectOrCreate?: EmploymentCreateOrConnectWithoutEstablishmentInput | EmploymentCreateOrConnectWithoutEstablishmentInput[]
    upsert?: EmploymentUpsertWithWhereUniqueWithoutEstablishmentInput | EmploymentUpsertWithWhereUniqueWithoutEstablishmentInput[]
    createMany?: EmploymentCreateManyEstablishmentInputEnvelope
    set?: EmploymentWhereUniqueInput | EmploymentWhereUniqueInput[]
    disconnect?: EmploymentWhereUniqueInput | EmploymentWhereUniqueInput[]
    delete?: EmploymentWhereUniqueInput | EmploymentWhereUniqueInput[]
    connect?: EmploymentWhereUniqueInput | EmploymentWhereUniqueInput[]
    update?: EmploymentUpdateWithWhereUniqueWithoutEstablishmentInput | EmploymentUpdateWithWhereUniqueWithoutEstablishmentInput[]
    updateMany?: EmploymentUpdateManyWithWhereWithoutEstablishmentInput | EmploymentUpdateManyWithWhereWithoutEstablishmentInput[]
    deleteMany?: EmploymentScalarWhereInput | EmploymentScalarWhereInput[]
  }

  export type UserCreateNestedManyWithoutAddressInput = {
    create?: XOR<UserCreateWithoutAddressInput, UserUncheckedCreateWithoutAddressInput> | UserCreateWithoutAddressInput[] | UserUncheckedCreateWithoutAddressInput[]
    connectOrCreate?: UserCreateOrConnectWithoutAddressInput | UserCreateOrConnectWithoutAddressInput[]
    createMany?: UserCreateManyAddressInputEnvelope
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
  }

  export type HealthDepartmentCreateNestedManyWithoutAddressInput = {
    create?: XOR<HealthDepartmentCreateWithoutAddressInput, HealthDepartmentUncheckedCreateWithoutAddressInput> | HealthDepartmentCreateWithoutAddressInput[] | HealthDepartmentUncheckedCreateWithoutAddressInput[]
    connectOrCreate?: HealthDepartmentCreateOrConnectWithoutAddressInput | HealthDepartmentCreateOrConnectWithoutAddressInput[]
    createMany?: HealthDepartmentCreateManyAddressInputEnvelope
    connect?: HealthDepartmentWhereUniqueInput | HealthDepartmentWhereUniqueInput[]
  }

  export type UserUncheckedCreateNestedManyWithoutAddressInput = {
    create?: XOR<UserCreateWithoutAddressInput, UserUncheckedCreateWithoutAddressInput> | UserCreateWithoutAddressInput[] | UserUncheckedCreateWithoutAddressInput[]
    connectOrCreate?: UserCreateOrConnectWithoutAddressInput | UserCreateOrConnectWithoutAddressInput[]
    createMany?: UserCreateManyAddressInputEnvelope
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
  }

  export type HealthDepartmentUncheckedCreateNestedManyWithoutAddressInput = {
    create?: XOR<HealthDepartmentCreateWithoutAddressInput, HealthDepartmentUncheckedCreateWithoutAddressInput> | HealthDepartmentCreateWithoutAddressInput[] | HealthDepartmentUncheckedCreateWithoutAddressInput[]
    connectOrCreate?: HealthDepartmentCreateOrConnectWithoutAddressInput | HealthDepartmentCreateOrConnectWithoutAddressInput[]
    createMany?: HealthDepartmentCreateManyAddressInputEnvelope
    connect?: HealthDepartmentWhereUniqueInput | HealthDepartmentWhereUniqueInput[]
  }

  export type UserUpdateManyWithoutAddressNestedInput = {
    create?: XOR<UserCreateWithoutAddressInput, UserUncheckedCreateWithoutAddressInput> | UserCreateWithoutAddressInput[] | UserUncheckedCreateWithoutAddressInput[]
    connectOrCreate?: UserCreateOrConnectWithoutAddressInput | UserCreateOrConnectWithoutAddressInput[]
    upsert?: UserUpsertWithWhereUniqueWithoutAddressInput | UserUpsertWithWhereUniqueWithoutAddressInput[]
    createMany?: UserCreateManyAddressInputEnvelope
    set?: UserWhereUniqueInput | UserWhereUniqueInput[]
    disconnect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    delete?: UserWhereUniqueInput | UserWhereUniqueInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    update?: UserUpdateWithWhereUniqueWithoutAddressInput | UserUpdateWithWhereUniqueWithoutAddressInput[]
    updateMany?: UserUpdateManyWithWhereWithoutAddressInput | UserUpdateManyWithWhereWithoutAddressInput[]
    deleteMany?: UserScalarWhereInput | UserScalarWhereInput[]
  }

  export type HealthDepartmentUpdateManyWithoutAddressNestedInput = {
    create?: XOR<HealthDepartmentCreateWithoutAddressInput, HealthDepartmentUncheckedCreateWithoutAddressInput> | HealthDepartmentCreateWithoutAddressInput[] | HealthDepartmentUncheckedCreateWithoutAddressInput[]
    connectOrCreate?: HealthDepartmentCreateOrConnectWithoutAddressInput | HealthDepartmentCreateOrConnectWithoutAddressInput[]
    upsert?: HealthDepartmentUpsertWithWhereUniqueWithoutAddressInput | HealthDepartmentUpsertWithWhereUniqueWithoutAddressInput[]
    createMany?: HealthDepartmentCreateManyAddressInputEnvelope
    set?: HealthDepartmentWhereUniqueInput | HealthDepartmentWhereUniqueInput[]
    disconnect?: HealthDepartmentWhereUniqueInput | HealthDepartmentWhereUniqueInput[]
    delete?: HealthDepartmentWhereUniqueInput | HealthDepartmentWhereUniqueInput[]
    connect?: HealthDepartmentWhereUniqueInput | HealthDepartmentWhereUniqueInput[]
    update?: HealthDepartmentUpdateWithWhereUniqueWithoutAddressInput | HealthDepartmentUpdateWithWhereUniqueWithoutAddressInput[]
    updateMany?: HealthDepartmentUpdateManyWithWhereWithoutAddressInput | HealthDepartmentUpdateManyWithWhereWithoutAddressInput[]
    deleteMany?: HealthDepartmentScalarWhereInput | HealthDepartmentScalarWhereInput[]
  }

  export type UserUncheckedUpdateManyWithoutAddressNestedInput = {
    create?: XOR<UserCreateWithoutAddressInput, UserUncheckedCreateWithoutAddressInput> | UserCreateWithoutAddressInput[] | UserUncheckedCreateWithoutAddressInput[]
    connectOrCreate?: UserCreateOrConnectWithoutAddressInput | UserCreateOrConnectWithoutAddressInput[]
    upsert?: UserUpsertWithWhereUniqueWithoutAddressInput | UserUpsertWithWhereUniqueWithoutAddressInput[]
    createMany?: UserCreateManyAddressInputEnvelope
    set?: UserWhereUniqueInput | UserWhereUniqueInput[]
    disconnect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    delete?: UserWhereUniqueInput | UserWhereUniqueInput[]
    connect?: UserWhereUniqueInput | UserWhereUniqueInput[]
    update?: UserUpdateWithWhereUniqueWithoutAddressInput | UserUpdateWithWhereUniqueWithoutAddressInput[]
    updateMany?: UserUpdateManyWithWhereWithoutAddressInput | UserUpdateManyWithWhereWithoutAddressInput[]
    deleteMany?: UserScalarWhereInput | UserScalarWhereInput[]
  }

  export type HealthDepartmentUncheckedUpdateManyWithoutAddressNestedInput = {
    create?: XOR<HealthDepartmentCreateWithoutAddressInput, HealthDepartmentUncheckedCreateWithoutAddressInput> | HealthDepartmentCreateWithoutAddressInput[] | HealthDepartmentUncheckedCreateWithoutAddressInput[]
    connectOrCreate?: HealthDepartmentCreateOrConnectWithoutAddressInput | HealthDepartmentCreateOrConnectWithoutAddressInput[]
    upsert?: HealthDepartmentUpsertWithWhereUniqueWithoutAddressInput | HealthDepartmentUpsertWithWhereUniqueWithoutAddressInput[]
    createMany?: HealthDepartmentCreateManyAddressInputEnvelope
    set?: HealthDepartmentWhereUniqueInput | HealthDepartmentWhereUniqueInput[]
    disconnect?: HealthDepartmentWhereUniqueInput | HealthDepartmentWhereUniqueInput[]
    delete?: HealthDepartmentWhereUniqueInput | HealthDepartmentWhereUniqueInput[]
    connect?: HealthDepartmentWhereUniqueInput | HealthDepartmentWhereUniqueInput[]
    update?: HealthDepartmentUpdateWithWhereUniqueWithoutAddressInput | HealthDepartmentUpdateWithWhereUniqueWithoutAddressInput[]
    updateMany?: HealthDepartmentUpdateManyWithWhereWithoutAddressInput | HealthDepartmentUpdateManyWithWhereWithoutAddressInput[]
    deleteMany?: HealthDepartmentScalarWhereInput | HealthDepartmentScalarWhereInput[]
  }

  export type UserCreateNestedOneWithoutEmploymentsInput = {
    create?: XOR<UserCreateWithoutEmploymentsInput, UserUncheckedCreateWithoutEmploymentsInput>
    connectOrCreate?: UserCreateOrConnectWithoutEmploymentsInput
    connect?: UserWhereUniqueInput
  }

  export type EstablishmentCreateNestedOneWithoutEmploymentsInput = {
    create?: XOR<EstablishmentCreateWithoutEmploymentsInput, EstablishmentUncheckedCreateWithoutEmploymentsInput>
    connectOrCreate?: EstablishmentCreateOrConnectWithoutEmploymentsInput
    connect?: EstablishmentWhereUniqueInput
  }

  export type HealthDepartmentCreateNestedOneWithoutEmploymentsInput = {
    create?: XOR<HealthDepartmentCreateWithoutEmploymentsInput, HealthDepartmentUncheckedCreateWithoutEmploymentsInput>
    connectOrCreate?: HealthDepartmentCreateOrConnectWithoutEmploymentsInput
    connect?: HealthDepartmentWhereUniqueInput
  }

  export type EnumEmploymentTypeFieldUpdateOperationsInput = {
    set?: $Enums.EmploymentType
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type UserUpdateOneRequiredWithoutEmploymentsNestedInput = {
    create?: XOR<UserCreateWithoutEmploymentsInput, UserUncheckedCreateWithoutEmploymentsInput>
    connectOrCreate?: UserCreateOrConnectWithoutEmploymentsInput
    upsert?: UserUpsertWithoutEmploymentsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutEmploymentsInput, UserUpdateWithoutEmploymentsInput>, UserUncheckedUpdateWithoutEmploymentsInput>
  }

  export type EstablishmentUpdateOneWithoutEmploymentsNestedInput = {
    create?: XOR<EstablishmentCreateWithoutEmploymentsInput, EstablishmentUncheckedCreateWithoutEmploymentsInput>
    connectOrCreate?: EstablishmentCreateOrConnectWithoutEmploymentsInput
    upsert?: EstablishmentUpsertWithoutEmploymentsInput
    disconnect?: EstablishmentWhereInput | boolean
    delete?: EstablishmentWhereInput | boolean
    connect?: EstablishmentWhereUniqueInput
    update?: XOR<XOR<EstablishmentUpdateToOneWithWhereWithoutEmploymentsInput, EstablishmentUpdateWithoutEmploymentsInput>, EstablishmentUncheckedUpdateWithoutEmploymentsInput>
  }

  export type HealthDepartmentUpdateOneWithoutEmploymentsNestedInput = {
    create?: XOR<HealthDepartmentCreateWithoutEmploymentsInput, HealthDepartmentUncheckedCreateWithoutEmploymentsInput>
    connectOrCreate?: HealthDepartmentCreateOrConnectWithoutEmploymentsInput
    upsert?: HealthDepartmentUpsertWithoutEmploymentsInput
    disconnect?: HealthDepartmentWhereInput | boolean
    delete?: HealthDepartmentWhereInput | boolean
    connect?: HealthDepartmentWhereUniqueInput
    update?: XOR<XOR<HealthDepartmentUpdateToOneWithWhereWithoutEmploymentsInput, HealthDepartmentUpdateWithoutEmploymentsInput>, HealthDepartmentUncheckedUpdateWithoutEmploymentsInput>
  }

  export type AddressCreateNestedOneWithoutUsersInput = {
    create?: XOR<AddressCreateWithoutUsersInput, AddressUncheckedCreateWithoutUsersInput>
    connectOrCreate?: AddressCreateOrConnectWithoutUsersInput
    connect?: AddressWhereUniqueInput
  }

  export type ProcedureCreateNestedManyWithoutPatientInput = {
    create?: XOR<ProcedureCreateWithoutPatientInput, ProcedureUncheckedCreateWithoutPatientInput> | ProcedureCreateWithoutPatientInput[] | ProcedureUncheckedCreateWithoutPatientInput[]
    connectOrCreate?: ProcedureCreateOrConnectWithoutPatientInput | ProcedureCreateOrConnectWithoutPatientInput[]
    createMany?: ProcedureCreateManyPatientInputEnvelope
    connect?: ProcedureWhereUniqueInput | ProcedureWhereUniqueInput[]
  }

  export type ProcedureCreateNestedManyWithoutProfessionalInput = {
    create?: XOR<ProcedureCreateWithoutProfessionalInput, ProcedureUncheckedCreateWithoutProfessionalInput> | ProcedureCreateWithoutProfessionalInput[] | ProcedureUncheckedCreateWithoutProfessionalInput[]
    connectOrCreate?: ProcedureCreateOrConnectWithoutProfessionalInput | ProcedureCreateOrConnectWithoutProfessionalInput[]
    createMany?: ProcedureCreateManyProfessionalInputEnvelope
    connect?: ProcedureWhereUniqueInput | ProcedureWhereUniqueInput[]
  }

  export type ProcedureCreateNestedManyWithoutEnteredByInput = {
    create?: XOR<ProcedureCreateWithoutEnteredByInput, ProcedureUncheckedCreateWithoutEnteredByInput> | ProcedureCreateWithoutEnteredByInput[] | ProcedureUncheckedCreateWithoutEnteredByInput[]
    connectOrCreate?: ProcedureCreateOrConnectWithoutEnteredByInput | ProcedureCreateOrConnectWithoutEnteredByInput[]
    createMany?: ProcedureCreateManyEnteredByInputEnvelope
    connect?: ProcedureWhereUniqueInput | ProcedureWhereUniqueInput[]
  }

  export type EmploymentCreateNestedManyWithoutUserInput = {
    create?: XOR<EmploymentCreateWithoutUserInput, EmploymentUncheckedCreateWithoutUserInput> | EmploymentCreateWithoutUserInput[] | EmploymentUncheckedCreateWithoutUserInput[]
    connectOrCreate?: EmploymentCreateOrConnectWithoutUserInput | EmploymentCreateOrConnectWithoutUserInput[]
    createMany?: EmploymentCreateManyUserInputEnvelope
    connect?: EmploymentWhereUniqueInput | EmploymentWhereUniqueInput[]
  }

  export type ProcedureUncheckedCreateNestedManyWithoutPatientInput = {
    create?: XOR<ProcedureCreateWithoutPatientInput, ProcedureUncheckedCreateWithoutPatientInput> | ProcedureCreateWithoutPatientInput[] | ProcedureUncheckedCreateWithoutPatientInput[]
    connectOrCreate?: ProcedureCreateOrConnectWithoutPatientInput | ProcedureCreateOrConnectWithoutPatientInput[]
    createMany?: ProcedureCreateManyPatientInputEnvelope
    connect?: ProcedureWhereUniqueInput | ProcedureWhereUniqueInput[]
  }

  export type ProcedureUncheckedCreateNestedManyWithoutProfessionalInput = {
    create?: XOR<ProcedureCreateWithoutProfessionalInput, ProcedureUncheckedCreateWithoutProfessionalInput> | ProcedureCreateWithoutProfessionalInput[] | ProcedureUncheckedCreateWithoutProfessionalInput[]
    connectOrCreate?: ProcedureCreateOrConnectWithoutProfessionalInput | ProcedureCreateOrConnectWithoutProfessionalInput[]
    createMany?: ProcedureCreateManyProfessionalInputEnvelope
    connect?: ProcedureWhereUniqueInput | ProcedureWhereUniqueInput[]
  }

  export type ProcedureUncheckedCreateNestedManyWithoutEnteredByInput = {
    create?: XOR<ProcedureCreateWithoutEnteredByInput, ProcedureUncheckedCreateWithoutEnteredByInput> | ProcedureCreateWithoutEnteredByInput[] | ProcedureUncheckedCreateWithoutEnteredByInput[]
    connectOrCreate?: ProcedureCreateOrConnectWithoutEnteredByInput | ProcedureCreateOrConnectWithoutEnteredByInput[]
    createMany?: ProcedureCreateManyEnteredByInputEnvelope
    connect?: ProcedureWhereUniqueInput | ProcedureWhereUniqueInput[]
  }

  export type EmploymentUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<EmploymentCreateWithoutUserInput, EmploymentUncheckedCreateWithoutUserInput> | EmploymentCreateWithoutUserInput[] | EmploymentUncheckedCreateWithoutUserInput[]
    connectOrCreate?: EmploymentCreateOrConnectWithoutUserInput | EmploymentCreateOrConnectWithoutUserInput[]
    createMany?: EmploymentCreateManyUserInputEnvelope
    connect?: EmploymentWhereUniqueInput | EmploymentWhereUniqueInput[]
  }

  export type EnumRaceFieldUpdateOperationsInput = {
    set?: $Enums.Race
  }

  export type EnumUserRoleEnumFieldUpdateOperationsInput = {
    set?: $Enums.UserRoleEnum
  }

  export type AddressUpdateOneWithoutUsersNestedInput = {
    create?: XOR<AddressCreateWithoutUsersInput, AddressUncheckedCreateWithoutUsersInput>
    connectOrCreate?: AddressCreateOrConnectWithoutUsersInput
    upsert?: AddressUpsertWithoutUsersInput
    disconnect?: AddressWhereInput | boolean
    delete?: AddressWhereInput | boolean
    connect?: AddressWhereUniqueInput
    update?: XOR<XOR<AddressUpdateToOneWithWhereWithoutUsersInput, AddressUpdateWithoutUsersInput>, AddressUncheckedUpdateWithoutUsersInput>
  }

  export type ProcedureUpdateManyWithoutPatientNestedInput = {
    create?: XOR<ProcedureCreateWithoutPatientInput, ProcedureUncheckedCreateWithoutPatientInput> | ProcedureCreateWithoutPatientInput[] | ProcedureUncheckedCreateWithoutPatientInput[]
    connectOrCreate?: ProcedureCreateOrConnectWithoutPatientInput | ProcedureCreateOrConnectWithoutPatientInput[]
    upsert?: ProcedureUpsertWithWhereUniqueWithoutPatientInput | ProcedureUpsertWithWhereUniqueWithoutPatientInput[]
    createMany?: ProcedureCreateManyPatientInputEnvelope
    set?: ProcedureWhereUniqueInput | ProcedureWhereUniqueInput[]
    disconnect?: ProcedureWhereUniqueInput | ProcedureWhereUniqueInput[]
    delete?: ProcedureWhereUniqueInput | ProcedureWhereUniqueInput[]
    connect?: ProcedureWhereUniqueInput | ProcedureWhereUniqueInput[]
    update?: ProcedureUpdateWithWhereUniqueWithoutPatientInput | ProcedureUpdateWithWhereUniqueWithoutPatientInput[]
    updateMany?: ProcedureUpdateManyWithWhereWithoutPatientInput | ProcedureUpdateManyWithWhereWithoutPatientInput[]
    deleteMany?: ProcedureScalarWhereInput | ProcedureScalarWhereInput[]
  }

  export type ProcedureUpdateManyWithoutProfessionalNestedInput = {
    create?: XOR<ProcedureCreateWithoutProfessionalInput, ProcedureUncheckedCreateWithoutProfessionalInput> | ProcedureCreateWithoutProfessionalInput[] | ProcedureUncheckedCreateWithoutProfessionalInput[]
    connectOrCreate?: ProcedureCreateOrConnectWithoutProfessionalInput | ProcedureCreateOrConnectWithoutProfessionalInput[]
    upsert?: ProcedureUpsertWithWhereUniqueWithoutProfessionalInput | ProcedureUpsertWithWhereUniqueWithoutProfessionalInput[]
    createMany?: ProcedureCreateManyProfessionalInputEnvelope
    set?: ProcedureWhereUniqueInput | ProcedureWhereUniqueInput[]
    disconnect?: ProcedureWhereUniqueInput | ProcedureWhereUniqueInput[]
    delete?: ProcedureWhereUniqueInput | ProcedureWhereUniqueInput[]
    connect?: ProcedureWhereUniqueInput | ProcedureWhereUniqueInput[]
    update?: ProcedureUpdateWithWhereUniqueWithoutProfessionalInput | ProcedureUpdateWithWhereUniqueWithoutProfessionalInput[]
    updateMany?: ProcedureUpdateManyWithWhereWithoutProfessionalInput | ProcedureUpdateManyWithWhereWithoutProfessionalInput[]
    deleteMany?: ProcedureScalarWhereInput | ProcedureScalarWhereInput[]
  }

  export type ProcedureUpdateManyWithoutEnteredByNestedInput = {
    create?: XOR<ProcedureCreateWithoutEnteredByInput, ProcedureUncheckedCreateWithoutEnteredByInput> | ProcedureCreateWithoutEnteredByInput[] | ProcedureUncheckedCreateWithoutEnteredByInput[]
    connectOrCreate?: ProcedureCreateOrConnectWithoutEnteredByInput | ProcedureCreateOrConnectWithoutEnteredByInput[]
    upsert?: ProcedureUpsertWithWhereUniqueWithoutEnteredByInput | ProcedureUpsertWithWhereUniqueWithoutEnteredByInput[]
    createMany?: ProcedureCreateManyEnteredByInputEnvelope
    set?: ProcedureWhereUniqueInput | ProcedureWhereUniqueInput[]
    disconnect?: ProcedureWhereUniqueInput | ProcedureWhereUniqueInput[]
    delete?: ProcedureWhereUniqueInput | ProcedureWhereUniqueInput[]
    connect?: ProcedureWhereUniqueInput | ProcedureWhereUniqueInput[]
    update?: ProcedureUpdateWithWhereUniqueWithoutEnteredByInput | ProcedureUpdateWithWhereUniqueWithoutEnteredByInput[]
    updateMany?: ProcedureUpdateManyWithWhereWithoutEnteredByInput | ProcedureUpdateManyWithWhereWithoutEnteredByInput[]
    deleteMany?: ProcedureScalarWhereInput | ProcedureScalarWhereInput[]
  }

  export type EmploymentUpdateManyWithoutUserNestedInput = {
    create?: XOR<EmploymentCreateWithoutUserInput, EmploymentUncheckedCreateWithoutUserInput> | EmploymentCreateWithoutUserInput[] | EmploymentUncheckedCreateWithoutUserInput[]
    connectOrCreate?: EmploymentCreateOrConnectWithoutUserInput | EmploymentCreateOrConnectWithoutUserInput[]
    upsert?: EmploymentUpsertWithWhereUniqueWithoutUserInput | EmploymentUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: EmploymentCreateManyUserInputEnvelope
    set?: EmploymentWhereUniqueInput | EmploymentWhereUniqueInput[]
    disconnect?: EmploymentWhereUniqueInput | EmploymentWhereUniqueInput[]
    delete?: EmploymentWhereUniqueInput | EmploymentWhereUniqueInput[]
    connect?: EmploymentWhereUniqueInput | EmploymentWhereUniqueInput[]
    update?: EmploymentUpdateWithWhereUniqueWithoutUserInput | EmploymentUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: EmploymentUpdateManyWithWhereWithoutUserInput | EmploymentUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: EmploymentScalarWhereInput | EmploymentScalarWhereInput[]
  }

  export type ProcedureUncheckedUpdateManyWithoutPatientNestedInput = {
    create?: XOR<ProcedureCreateWithoutPatientInput, ProcedureUncheckedCreateWithoutPatientInput> | ProcedureCreateWithoutPatientInput[] | ProcedureUncheckedCreateWithoutPatientInput[]
    connectOrCreate?: ProcedureCreateOrConnectWithoutPatientInput | ProcedureCreateOrConnectWithoutPatientInput[]
    upsert?: ProcedureUpsertWithWhereUniqueWithoutPatientInput | ProcedureUpsertWithWhereUniqueWithoutPatientInput[]
    createMany?: ProcedureCreateManyPatientInputEnvelope
    set?: ProcedureWhereUniqueInput | ProcedureWhereUniqueInput[]
    disconnect?: ProcedureWhereUniqueInput | ProcedureWhereUniqueInput[]
    delete?: ProcedureWhereUniqueInput | ProcedureWhereUniqueInput[]
    connect?: ProcedureWhereUniqueInput | ProcedureWhereUniqueInput[]
    update?: ProcedureUpdateWithWhereUniqueWithoutPatientInput | ProcedureUpdateWithWhereUniqueWithoutPatientInput[]
    updateMany?: ProcedureUpdateManyWithWhereWithoutPatientInput | ProcedureUpdateManyWithWhereWithoutPatientInput[]
    deleteMany?: ProcedureScalarWhereInput | ProcedureScalarWhereInput[]
  }

  export type ProcedureUncheckedUpdateManyWithoutProfessionalNestedInput = {
    create?: XOR<ProcedureCreateWithoutProfessionalInput, ProcedureUncheckedCreateWithoutProfessionalInput> | ProcedureCreateWithoutProfessionalInput[] | ProcedureUncheckedCreateWithoutProfessionalInput[]
    connectOrCreate?: ProcedureCreateOrConnectWithoutProfessionalInput | ProcedureCreateOrConnectWithoutProfessionalInput[]
    upsert?: ProcedureUpsertWithWhereUniqueWithoutProfessionalInput | ProcedureUpsertWithWhereUniqueWithoutProfessionalInput[]
    createMany?: ProcedureCreateManyProfessionalInputEnvelope
    set?: ProcedureWhereUniqueInput | ProcedureWhereUniqueInput[]
    disconnect?: ProcedureWhereUniqueInput | ProcedureWhereUniqueInput[]
    delete?: ProcedureWhereUniqueInput | ProcedureWhereUniqueInput[]
    connect?: ProcedureWhereUniqueInput | ProcedureWhereUniqueInput[]
    update?: ProcedureUpdateWithWhereUniqueWithoutProfessionalInput | ProcedureUpdateWithWhereUniqueWithoutProfessionalInput[]
    updateMany?: ProcedureUpdateManyWithWhereWithoutProfessionalInput | ProcedureUpdateManyWithWhereWithoutProfessionalInput[]
    deleteMany?: ProcedureScalarWhereInput | ProcedureScalarWhereInput[]
  }

  export type ProcedureUncheckedUpdateManyWithoutEnteredByNestedInput = {
    create?: XOR<ProcedureCreateWithoutEnteredByInput, ProcedureUncheckedCreateWithoutEnteredByInput> | ProcedureCreateWithoutEnteredByInput[] | ProcedureUncheckedCreateWithoutEnteredByInput[]
    connectOrCreate?: ProcedureCreateOrConnectWithoutEnteredByInput | ProcedureCreateOrConnectWithoutEnteredByInput[]
    upsert?: ProcedureUpsertWithWhereUniqueWithoutEnteredByInput | ProcedureUpsertWithWhereUniqueWithoutEnteredByInput[]
    createMany?: ProcedureCreateManyEnteredByInputEnvelope
    set?: ProcedureWhereUniqueInput | ProcedureWhereUniqueInput[]
    disconnect?: ProcedureWhereUniqueInput | ProcedureWhereUniqueInput[]
    delete?: ProcedureWhereUniqueInput | ProcedureWhereUniqueInput[]
    connect?: ProcedureWhereUniqueInput | ProcedureWhereUniqueInput[]
    update?: ProcedureUpdateWithWhereUniqueWithoutEnteredByInput | ProcedureUpdateWithWhereUniqueWithoutEnteredByInput[]
    updateMany?: ProcedureUpdateManyWithWhereWithoutEnteredByInput | ProcedureUpdateManyWithWhereWithoutEnteredByInput[]
    deleteMany?: ProcedureScalarWhereInput | ProcedureScalarWhereInput[]
  }

  export type EmploymentUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<EmploymentCreateWithoutUserInput, EmploymentUncheckedCreateWithoutUserInput> | EmploymentCreateWithoutUserInput[] | EmploymentUncheckedCreateWithoutUserInput[]
    connectOrCreate?: EmploymentCreateOrConnectWithoutUserInput | EmploymentCreateOrConnectWithoutUserInput[]
    upsert?: EmploymentUpsertWithWhereUniqueWithoutUserInput | EmploymentUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: EmploymentCreateManyUserInputEnvelope
    set?: EmploymentWhereUniqueInput | EmploymentWhereUniqueInput[]
    disconnect?: EmploymentWhereUniqueInput | EmploymentWhereUniqueInput[]
    delete?: EmploymentWhereUniqueInput | EmploymentWhereUniqueInput[]
    connect?: EmploymentWhereUniqueInput | EmploymentWhereUniqueInput[]
    update?: EmploymentUpdateWithWhereUniqueWithoutUserInput | EmploymentUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: EmploymentUpdateManyWithWhereWithoutUserInput | EmploymentUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: EmploymentScalarWhereInput | EmploymentScalarWhereInput[]
  }

  export type EstablishmentCreateNestedOneWithoutProceduresInput = {
    create?: XOR<EstablishmentCreateWithoutProceduresInput, EstablishmentUncheckedCreateWithoutProceduresInput>
    connectOrCreate?: EstablishmentCreateOrConnectWithoutProceduresInput
    connect?: EstablishmentWhereUniqueInput
  }

  export type UserCreateNestedOneWithoutProceduresAsPatientInput = {
    create?: XOR<UserCreateWithoutProceduresAsPatientInput, UserUncheckedCreateWithoutProceduresAsPatientInput>
    connectOrCreate?: UserCreateOrConnectWithoutProceduresAsPatientInput
    connect?: UserWhereUniqueInput
  }

  export type UserCreateNestedOneWithoutProceduresAsProfessionalInput = {
    create?: XOR<UserCreateWithoutProceduresAsProfessionalInput, UserUncheckedCreateWithoutProceduresAsProfessionalInput>
    connectOrCreate?: UserCreateOrConnectWithoutProceduresAsProfessionalInput
    connect?: UserWhereUniqueInput
  }

  export type UserCreateNestedOneWithoutProceduresEnteredInput = {
    create?: XOR<UserCreateWithoutProceduresEnteredInput, UserUncheckedCreateWithoutProceduresEnteredInput>
    connectOrCreate?: UserCreateOrConnectWithoutProceduresEnteredInput
    connect?: UserWhereUniqueInput
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type EstablishmentUpdateOneRequiredWithoutProceduresNestedInput = {
    create?: XOR<EstablishmentCreateWithoutProceduresInput, EstablishmentUncheckedCreateWithoutProceduresInput>
    connectOrCreate?: EstablishmentCreateOrConnectWithoutProceduresInput
    upsert?: EstablishmentUpsertWithoutProceduresInput
    connect?: EstablishmentWhereUniqueInput
    update?: XOR<XOR<EstablishmentUpdateToOneWithWhereWithoutProceduresInput, EstablishmentUpdateWithoutProceduresInput>, EstablishmentUncheckedUpdateWithoutProceduresInput>
  }

  export type UserUpdateOneRequiredWithoutProceduresAsPatientNestedInput = {
    create?: XOR<UserCreateWithoutProceduresAsPatientInput, UserUncheckedCreateWithoutProceduresAsPatientInput>
    connectOrCreate?: UserCreateOrConnectWithoutProceduresAsPatientInput
    upsert?: UserUpsertWithoutProceduresAsPatientInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutProceduresAsPatientInput, UserUpdateWithoutProceduresAsPatientInput>, UserUncheckedUpdateWithoutProceduresAsPatientInput>
  }

  export type UserUpdateOneRequiredWithoutProceduresAsProfessionalNestedInput = {
    create?: XOR<UserCreateWithoutProceduresAsProfessionalInput, UserUncheckedCreateWithoutProceduresAsProfessionalInput>
    connectOrCreate?: UserCreateOrConnectWithoutProceduresAsProfessionalInput
    upsert?: UserUpsertWithoutProceduresAsProfessionalInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutProceduresAsProfessionalInput, UserUpdateWithoutProceduresAsProfessionalInput>, UserUncheckedUpdateWithoutProceduresAsProfessionalInput>
  }

  export type UserUpdateOneRequiredWithoutProceduresEnteredNestedInput = {
    create?: XOR<UserCreateWithoutProceduresEnteredInput, UserUncheckedCreateWithoutProceduresEnteredInput>
    connectOrCreate?: UserCreateOrConnectWithoutProceduresEnteredInput
    upsert?: UserUpsertWithoutProceduresEnteredInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutProceduresEnteredInput, UserUpdateWithoutProceduresEnteredInput>, UserUncheckedUpdateWithoutProceduresEnteredInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedEnumEmploymentTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.EmploymentType | EnumEmploymentTypeFieldRefInput<$PrismaModel>
    in?: $Enums.EmploymentType[] | ListEnumEmploymentTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.EmploymentType[] | ListEnumEmploymentTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumEmploymentTypeFilter<$PrismaModel> | $Enums.EmploymentType
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedEnumEmploymentTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.EmploymentType | EnumEmploymentTypeFieldRefInput<$PrismaModel>
    in?: $Enums.EmploymentType[] | ListEnumEmploymentTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.EmploymentType[] | ListEnumEmploymentTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumEmploymentTypeWithAggregatesFilter<$PrismaModel> | $Enums.EmploymentType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumEmploymentTypeFilter<$PrismaModel>
    _max?: NestedEnumEmploymentTypeFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedEnumRaceFilter<$PrismaModel = never> = {
    equals?: $Enums.Race | EnumRaceFieldRefInput<$PrismaModel>
    in?: $Enums.Race[] | ListEnumRaceFieldRefInput<$PrismaModel>
    notIn?: $Enums.Race[] | ListEnumRaceFieldRefInput<$PrismaModel>
    not?: NestedEnumRaceFilter<$PrismaModel> | $Enums.Race
  }

  export type NestedEnumUserRoleEnumFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRoleEnum | EnumUserRoleEnumFieldRefInput<$PrismaModel>
    in?: $Enums.UserRoleEnum[] | ListEnumUserRoleEnumFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRoleEnum[] | ListEnumUserRoleEnumFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleEnumFilter<$PrismaModel> | $Enums.UserRoleEnum
  }

  export type NestedEnumRaceWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Race | EnumRaceFieldRefInput<$PrismaModel>
    in?: $Enums.Race[] | ListEnumRaceFieldRefInput<$PrismaModel>
    notIn?: $Enums.Race[] | ListEnumRaceFieldRefInput<$PrismaModel>
    not?: NestedEnumRaceWithAggregatesFilter<$PrismaModel> | $Enums.Race
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRaceFilter<$PrismaModel>
    _max?: NestedEnumRaceFilter<$PrismaModel>
  }

  export type NestedEnumUserRoleEnumWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRoleEnum | EnumUserRoleEnumFieldRefInput<$PrismaModel>
    in?: $Enums.UserRoleEnum[] | ListEnumUserRoleEnumFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRoleEnum[] | ListEnumUserRoleEnumFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleEnumWithAggregatesFilter<$PrismaModel> | $Enums.UserRoleEnum
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumUserRoleEnumFilter<$PrismaModel>
    _max?: NestedEnumUserRoleEnumFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type AddressCreateWithoutHealthDepartmentsInput = {
    id?: string
    street: string
    city: string
    state: string
    zipCode: string
    neighborhood: string
    users?: UserCreateNestedManyWithoutAddressInput
  }

  export type AddressUncheckedCreateWithoutHealthDepartmentsInput = {
    id?: string
    street: string
    city: string
    state: string
    zipCode: string
    neighborhood: string
    users?: UserUncheckedCreateNestedManyWithoutAddressInput
  }

  export type AddressCreateOrConnectWithoutHealthDepartmentsInput = {
    where: AddressWhereUniqueInput
    create: XOR<AddressCreateWithoutHealthDepartmentsInput, AddressUncheckedCreateWithoutHealthDepartmentsInput>
  }

  export type EstablishmentCreateWithoutHealthDepartmentInput = {
    id: string
    name: string
    procedures?: ProcedureCreateNestedManyWithoutEstablishmentInput
    employments?: EmploymentCreateNestedManyWithoutEstablishmentInput
  }

  export type EstablishmentUncheckedCreateWithoutHealthDepartmentInput = {
    id: string
    name: string
    procedures?: ProcedureUncheckedCreateNestedManyWithoutEstablishmentInput
    employments?: EmploymentUncheckedCreateNestedManyWithoutEstablishmentInput
  }

  export type EstablishmentCreateOrConnectWithoutHealthDepartmentInput = {
    where: EstablishmentWhereUniqueInput
    create: XOR<EstablishmentCreateWithoutHealthDepartmentInput, EstablishmentUncheckedCreateWithoutHealthDepartmentInput>
  }

  export type EstablishmentCreateManyHealthDepartmentInputEnvelope = {
    data: EstablishmentCreateManyHealthDepartmentInput | EstablishmentCreateManyHealthDepartmentInput[]
    skipDuplicates?: boolean
  }

  export type EmploymentCreateWithoutHealthDepartmentInput = {
    id?: string
    type: $Enums.EmploymentType
    role: string
    hiredAt: Date | string
    firedAt?: Date | string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutEmploymentsInput
    establishment?: EstablishmentCreateNestedOneWithoutEmploymentsInput
  }

  export type EmploymentUncheckedCreateWithoutHealthDepartmentInput = {
    id?: string
    userCpf: string
    type: $Enums.EmploymentType
    establishmentId?: string | null
    role: string
    hiredAt: Date | string
    firedAt?: Date | string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type EmploymentCreateOrConnectWithoutHealthDepartmentInput = {
    where: EmploymentWhereUniqueInput
    create: XOR<EmploymentCreateWithoutHealthDepartmentInput, EmploymentUncheckedCreateWithoutHealthDepartmentInput>
  }

  export type EmploymentCreateManyHealthDepartmentInputEnvelope = {
    data: EmploymentCreateManyHealthDepartmentInput | EmploymentCreateManyHealthDepartmentInput[]
    skipDuplicates?: boolean
  }

  export type AddressUpsertWithoutHealthDepartmentsInput = {
    update: XOR<AddressUpdateWithoutHealthDepartmentsInput, AddressUncheckedUpdateWithoutHealthDepartmentsInput>
    create: XOR<AddressCreateWithoutHealthDepartmentsInput, AddressUncheckedCreateWithoutHealthDepartmentsInput>
    where?: AddressWhereInput
  }

  export type AddressUpdateToOneWithWhereWithoutHealthDepartmentsInput = {
    where?: AddressWhereInput
    data: XOR<AddressUpdateWithoutHealthDepartmentsInput, AddressUncheckedUpdateWithoutHealthDepartmentsInput>
  }

  export type AddressUpdateWithoutHealthDepartmentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    street?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    zipCode?: StringFieldUpdateOperationsInput | string
    neighborhood?: StringFieldUpdateOperationsInput | string
    users?: UserUpdateManyWithoutAddressNestedInput
  }

  export type AddressUncheckedUpdateWithoutHealthDepartmentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    street?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    zipCode?: StringFieldUpdateOperationsInput | string
    neighborhood?: StringFieldUpdateOperationsInput | string
    users?: UserUncheckedUpdateManyWithoutAddressNestedInput
  }

  export type EstablishmentUpsertWithWhereUniqueWithoutHealthDepartmentInput = {
    where: EstablishmentWhereUniqueInput
    update: XOR<EstablishmentUpdateWithoutHealthDepartmentInput, EstablishmentUncheckedUpdateWithoutHealthDepartmentInput>
    create: XOR<EstablishmentCreateWithoutHealthDepartmentInput, EstablishmentUncheckedCreateWithoutHealthDepartmentInput>
  }

  export type EstablishmentUpdateWithWhereUniqueWithoutHealthDepartmentInput = {
    where: EstablishmentWhereUniqueInput
    data: XOR<EstablishmentUpdateWithoutHealthDepartmentInput, EstablishmentUncheckedUpdateWithoutHealthDepartmentInput>
  }

  export type EstablishmentUpdateManyWithWhereWithoutHealthDepartmentInput = {
    where: EstablishmentScalarWhereInput
    data: XOR<EstablishmentUpdateManyMutationInput, EstablishmentUncheckedUpdateManyWithoutHealthDepartmentInput>
  }

  export type EstablishmentScalarWhereInput = {
    AND?: EstablishmentScalarWhereInput | EstablishmentScalarWhereInput[]
    OR?: EstablishmentScalarWhereInput[]
    NOT?: EstablishmentScalarWhereInput | EstablishmentScalarWhereInput[]
    id?: StringFilter<"Establishment"> | string
    name?: StringFilter<"Establishment"> | string
    healthDepartmentId?: StringNullableFilter<"Establishment"> | string | null
  }

  export type EmploymentUpsertWithWhereUniqueWithoutHealthDepartmentInput = {
    where: EmploymentWhereUniqueInput
    update: XOR<EmploymentUpdateWithoutHealthDepartmentInput, EmploymentUncheckedUpdateWithoutHealthDepartmentInput>
    create: XOR<EmploymentCreateWithoutHealthDepartmentInput, EmploymentUncheckedCreateWithoutHealthDepartmentInput>
  }

  export type EmploymentUpdateWithWhereUniqueWithoutHealthDepartmentInput = {
    where: EmploymentWhereUniqueInput
    data: XOR<EmploymentUpdateWithoutHealthDepartmentInput, EmploymentUncheckedUpdateWithoutHealthDepartmentInput>
  }

  export type EmploymentUpdateManyWithWhereWithoutHealthDepartmentInput = {
    where: EmploymentScalarWhereInput
    data: XOR<EmploymentUpdateManyMutationInput, EmploymentUncheckedUpdateManyWithoutHealthDepartmentInput>
  }

  export type EmploymentScalarWhereInput = {
    AND?: EmploymentScalarWhereInput | EmploymentScalarWhereInput[]
    OR?: EmploymentScalarWhereInput[]
    NOT?: EmploymentScalarWhereInput | EmploymentScalarWhereInput[]
    id?: StringFilter<"Employment"> | string
    userCpf?: StringFilter<"Employment"> | string
    type?: EnumEmploymentTypeFilter<"Employment"> | $Enums.EmploymentType
    establishmentId?: StringNullableFilter<"Employment"> | string | null
    healthDepartmentId?: StringNullableFilter<"Employment"> | string | null
    role?: StringFilter<"Employment"> | string
    hiredAt?: DateTimeFilter<"Employment"> | Date | string
    firedAt?: DateTimeNullableFilter<"Employment"> | Date | string | null
    isActive?: BoolFilter<"Employment"> | boolean
    createdAt?: DateTimeFilter<"Employment"> | Date | string
    updatedAt?: DateTimeFilter<"Employment"> | Date | string
  }

  export type HealthDepartmentCreateWithoutEstablishmentsInput = {
    id: string
    name: string
    city: string
    state: string
    address?: AddressCreateNestedOneWithoutHealthDepartmentsInput
    employments?: EmploymentCreateNestedManyWithoutHealthDepartmentInput
  }

  export type HealthDepartmentUncheckedCreateWithoutEstablishmentsInput = {
    id: string
    name: string
    city: string
    state: string
    addressId?: string | null
    employments?: EmploymentUncheckedCreateNestedManyWithoutHealthDepartmentInput
  }

  export type HealthDepartmentCreateOrConnectWithoutEstablishmentsInput = {
    where: HealthDepartmentWhereUniqueInput
    create: XOR<HealthDepartmentCreateWithoutEstablishmentsInput, HealthDepartmentUncheckedCreateWithoutEstablishmentsInput>
  }

  export type ProcedureCreateWithoutEstablishmentInput = {
    id?: string
    code: number
    date: Date | string
    patient: UserCreateNestedOneWithoutProceduresAsPatientInput
    professional: UserCreateNestedOneWithoutProceduresAsProfessionalInput
    enteredBy: UserCreateNestedOneWithoutProceduresEnteredInput
  }

  export type ProcedureUncheckedCreateWithoutEstablishmentInput = {
    id?: string
    code: number
    date: Date | string
    patientCpf: string
    professionalCpf: string
    enteredByCpf: string
  }

  export type ProcedureCreateOrConnectWithoutEstablishmentInput = {
    where: ProcedureWhereUniqueInput
    create: XOR<ProcedureCreateWithoutEstablishmentInput, ProcedureUncheckedCreateWithoutEstablishmentInput>
  }

  export type ProcedureCreateManyEstablishmentInputEnvelope = {
    data: ProcedureCreateManyEstablishmentInput | ProcedureCreateManyEstablishmentInput[]
    skipDuplicates?: boolean
  }

  export type EmploymentCreateWithoutEstablishmentInput = {
    id?: string
    type: $Enums.EmploymentType
    role: string
    hiredAt: Date | string
    firedAt?: Date | string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    user: UserCreateNestedOneWithoutEmploymentsInput
    healthDepartment?: HealthDepartmentCreateNestedOneWithoutEmploymentsInput
  }

  export type EmploymentUncheckedCreateWithoutEstablishmentInput = {
    id?: string
    userCpf: string
    type: $Enums.EmploymentType
    healthDepartmentId?: string | null
    role: string
    hiredAt: Date | string
    firedAt?: Date | string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type EmploymentCreateOrConnectWithoutEstablishmentInput = {
    where: EmploymentWhereUniqueInput
    create: XOR<EmploymentCreateWithoutEstablishmentInput, EmploymentUncheckedCreateWithoutEstablishmentInput>
  }

  export type EmploymentCreateManyEstablishmentInputEnvelope = {
    data: EmploymentCreateManyEstablishmentInput | EmploymentCreateManyEstablishmentInput[]
    skipDuplicates?: boolean
  }

  export type HealthDepartmentUpsertWithoutEstablishmentsInput = {
    update: XOR<HealthDepartmentUpdateWithoutEstablishmentsInput, HealthDepartmentUncheckedUpdateWithoutEstablishmentsInput>
    create: XOR<HealthDepartmentCreateWithoutEstablishmentsInput, HealthDepartmentUncheckedCreateWithoutEstablishmentsInput>
    where?: HealthDepartmentWhereInput
  }

  export type HealthDepartmentUpdateToOneWithWhereWithoutEstablishmentsInput = {
    where?: HealthDepartmentWhereInput
    data: XOR<HealthDepartmentUpdateWithoutEstablishmentsInput, HealthDepartmentUncheckedUpdateWithoutEstablishmentsInput>
  }

  export type HealthDepartmentUpdateWithoutEstablishmentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    address?: AddressUpdateOneWithoutHealthDepartmentsNestedInput
    employments?: EmploymentUpdateManyWithoutHealthDepartmentNestedInput
  }

  export type HealthDepartmentUncheckedUpdateWithoutEstablishmentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    addressId?: NullableStringFieldUpdateOperationsInput | string | null
    employments?: EmploymentUncheckedUpdateManyWithoutHealthDepartmentNestedInput
  }

  export type ProcedureUpsertWithWhereUniqueWithoutEstablishmentInput = {
    where: ProcedureWhereUniqueInput
    update: XOR<ProcedureUpdateWithoutEstablishmentInput, ProcedureUncheckedUpdateWithoutEstablishmentInput>
    create: XOR<ProcedureCreateWithoutEstablishmentInput, ProcedureUncheckedCreateWithoutEstablishmentInput>
  }

  export type ProcedureUpdateWithWhereUniqueWithoutEstablishmentInput = {
    where: ProcedureWhereUniqueInput
    data: XOR<ProcedureUpdateWithoutEstablishmentInput, ProcedureUncheckedUpdateWithoutEstablishmentInput>
  }

  export type ProcedureUpdateManyWithWhereWithoutEstablishmentInput = {
    where: ProcedureScalarWhereInput
    data: XOR<ProcedureUpdateManyMutationInput, ProcedureUncheckedUpdateManyWithoutEstablishmentInput>
  }

  export type ProcedureScalarWhereInput = {
    AND?: ProcedureScalarWhereInput | ProcedureScalarWhereInput[]
    OR?: ProcedureScalarWhereInput[]
    NOT?: ProcedureScalarWhereInput | ProcedureScalarWhereInput[]
    id?: StringFilter<"Procedure"> | string
    code?: IntFilter<"Procedure"> | number
    date?: DateTimeFilter<"Procedure"> | Date | string
    establishmentId?: StringFilter<"Procedure"> | string
    patientCpf?: StringFilter<"Procedure"> | string
    professionalCpf?: StringFilter<"Procedure"> | string
    enteredByCpf?: StringFilter<"Procedure"> | string
  }

  export type EmploymentUpsertWithWhereUniqueWithoutEstablishmentInput = {
    where: EmploymentWhereUniqueInput
    update: XOR<EmploymentUpdateWithoutEstablishmentInput, EmploymentUncheckedUpdateWithoutEstablishmentInput>
    create: XOR<EmploymentCreateWithoutEstablishmentInput, EmploymentUncheckedCreateWithoutEstablishmentInput>
  }

  export type EmploymentUpdateWithWhereUniqueWithoutEstablishmentInput = {
    where: EmploymentWhereUniqueInput
    data: XOR<EmploymentUpdateWithoutEstablishmentInput, EmploymentUncheckedUpdateWithoutEstablishmentInput>
  }

  export type EmploymentUpdateManyWithWhereWithoutEstablishmentInput = {
    where: EmploymentScalarWhereInput
    data: XOR<EmploymentUpdateManyMutationInput, EmploymentUncheckedUpdateManyWithoutEstablishmentInput>
  }

  export type UserCreateWithoutAddressInput = {
    cpfOrCns: string
    name: string
    password: string
    birthDate: Date | string
    phone?: string | null
    email?: string | null
    race: $Enums.Race
    role: $Enums.UserRoleEnum
    proceduresAsPatient?: ProcedureCreateNestedManyWithoutPatientInput
    proceduresAsProfessional?: ProcedureCreateNestedManyWithoutProfessionalInput
    proceduresEntered?: ProcedureCreateNestedManyWithoutEnteredByInput
    employments?: EmploymentCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutAddressInput = {
    cpfOrCns: string
    name: string
    password: string
    birthDate: Date | string
    phone?: string | null
    email?: string | null
    race: $Enums.Race
    role: $Enums.UserRoleEnum
    proceduresAsPatient?: ProcedureUncheckedCreateNestedManyWithoutPatientInput
    proceduresAsProfessional?: ProcedureUncheckedCreateNestedManyWithoutProfessionalInput
    proceduresEntered?: ProcedureUncheckedCreateNestedManyWithoutEnteredByInput
    employments?: EmploymentUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutAddressInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutAddressInput, UserUncheckedCreateWithoutAddressInput>
  }

  export type UserCreateManyAddressInputEnvelope = {
    data: UserCreateManyAddressInput | UserCreateManyAddressInput[]
    skipDuplicates?: boolean
  }

  export type HealthDepartmentCreateWithoutAddressInput = {
    id: string
    name: string
    city: string
    state: string
    establishments?: EstablishmentCreateNestedManyWithoutHealthDepartmentInput
    employments?: EmploymentCreateNestedManyWithoutHealthDepartmentInput
  }

  export type HealthDepartmentUncheckedCreateWithoutAddressInput = {
    id: string
    name: string
    city: string
    state: string
    establishments?: EstablishmentUncheckedCreateNestedManyWithoutHealthDepartmentInput
    employments?: EmploymentUncheckedCreateNestedManyWithoutHealthDepartmentInput
  }

  export type HealthDepartmentCreateOrConnectWithoutAddressInput = {
    where: HealthDepartmentWhereUniqueInput
    create: XOR<HealthDepartmentCreateWithoutAddressInput, HealthDepartmentUncheckedCreateWithoutAddressInput>
  }

  export type HealthDepartmentCreateManyAddressInputEnvelope = {
    data: HealthDepartmentCreateManyAddressInput | HealthDepartmentCreateManyAddressInput[]
    skipDuplicates?: boolean
  }

  export type UserUpsertWithWhereUniqueWithoutAddressInput = {
    where: UserWhereUniqueInput
    update: XOR<UserUpdateWithoutAddressInput, UserUncheckedUpdateWithoutAddressInput>
    create: XOR<UserCreateWithoutAddressInput, UserUncheckedCreateWithoutAddressInput>
  }

  export type UserUpdateWithWhereUniqueWithoutAddressInput = {
    where: UserWhereUniqueInput
    data: XOR<UserUpdateWithoutAddressInput, UserUncheckedUpdateWithoutAddressInput>
  }

  export type UserUpdateManyWithWhereWithoutAddressInput = {
    where: UserScalarWhereInput
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyWithoutAddressInput>
  }

  export type UserScalarWhereInput = {
    AND?: UserScalarWhereInput | UserScalarWhereInput[]
    OR?: UserScalarWhereInput[]
    NOT?: UserScalarWhereInput | UserScalarWhereInput[]
    cpfOrCns?: StringFilter<"User"> | string
    name?: StringFilter<"User"> | string
    password?: StringFilter<"User"> | string
    birthDate?: DateTimeFilter<"User"> | Date | string
    phone?: StringNullableFilter<"User"> | string | null
    email?: StringNullableFilter<"User"> | string | null
    race?: EnumRaceFilter<"User"> | $Enums.Race
    addressId?: StringNullableFilter<"User"> | string | null
    role?: EnumUserRoleEnumFilter<"User"> | $Enums.UserRoleEnum
  }

  export type HealthDepartmentUpsertWithWhereUniqueWithoutAddressInput = {
    where: HealthDepartmentWhereUniqueInput
    update: XOR<HealthDepartmentUpdateWithoutAddressInput, HealthDepartmentUncheckedUpdateWithoutAddressInput>
    create: XOR<HealthDepartmentCreateWithoutAddressInput, HealthDepartmentUncheckedCreateWithoutAddressInput>
  }

  export type HealthDepartmentUpdateWithWhereUniqueWithoutAddressInput = {
    where: HealthDepartmentWhereUniqueInput
    data: XOR<HealthDepartmentUpdateWithoutAddressInput, HealthDepartmentUncheckedUpdateWithoutAddressInput>
  }

  export type HealthDepartmentUpdateManyWithWhereWithoutAddressInput = {
    where: HealthDepartmentScalarWhereInput
    data: XOR<HealthDepartmentUpdateManyMutationInput, HealthDepartmentUncheckedUpdateManyWithoutAddressInput>
  }

  export type HealthDepartmentScalarWhereInput = {
    AND?: HealthDepartmentScalarWhereInput | HealthDepartmentScalarWhereInput[]
    OR?: HealthDepartmentScalarWhereInput[]
    NOT?: HealthDepartmentScalarWhereInput | HealthDepartmentScalarWhereInput[]
    id?: StringFilter<"HealthDepartment"> | string
    name?: StringFilter<"HealthDepartment"> | string
    city?: StringFilter<"HealthDepartment"> | string
    state?: StringFilter<"HealthDepartment"> | string
    addressId?: StringNullableFilter<"HealthDepartment"> | string | null
  }

  export type UserCreateWithoutEmploymentsInput = {
    cpfOrCns: string
    name: string
    password: string
    birthDate: Date | string
    phone?: string | null
    email?: string | null
    race: $Enums.Race
    role: $Enums.UserRoleEnum
    address?: AddressCreateNestedOneWithoutUsersInput
    proceduresAsPatient?: ProcedureCreateNestedManyWithoutPatientInput
    proceduresAsProfessional?: ProcedureCreateNestedManyWithoutProfessionalInput
    proceduresEntered?: ProcedureCreateNestedManyWithoutEnteredByInput
  }

  export type UserUncheckedCreateWithoutEmploymentsInput = {
    cpfOrCns: string
    name: string
    password: string
    birthDate: Date | string
    phone?: string | null
    email?: string | null
    race: $Enums.Race
    addressId?: string | null
    role: $Enums.UserRoleEnum
    proceduresAsPatient?: ProcedureUncheckedCreateNestedManyWithoutPatientInput
    proceduresAsProfessional?: ProcedureUncheckedCreateNestedManyWithoutProfessionalInput
    proceduresEntered?: ProcedureUncheckedCreateNestedManyWithoutEnteredByInput
  }

  export type UserCreateOrConnectWithoutEmploymentsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutEmploymentsInput, UserUncheckedCreateWithoutEmploymentsInput>
  }

  export type EstablishmentCreateWithoutEmploymentsInput = {
    id: string
    name: string
    healthDepartment?: HealthDepartmentCreateNestedOneWithoutEstablishmentsInput
    procedures?: ProcedureCreateNestedManyWithoutEstablishmentInput
  }

  export type EstablishmentUncheckedCreateWithoutEmploymentsInput = {
    id: string
    name: string
    healthDepartmentId?: string | null
    procedures?: ProcedureUncheckedCreateNestedManyWithoutEstablishmentInput
  }

  export type EstablishmentCreateOrConnectWithoutEmploymentsInput = {
    where: EstablishmentWhereUniqueInput
    create: XOR<EstablishmentCreateWithoutEmploymentsInput, EstablishmentUncheckedCreateWithoutEmploymentsInput>
  }

  export type HealthDepartmentCreateWithoutEmploymentsInput = {
    id: string
    name: string
    city: string
    state: string
    address?: AddressCreateNestedOneWithoutHealthDepartmentsInput
    establishments?: EstablishmentCreateNestedManyWithoutHealthDepartmentInput
  }

  export type HealthDepartmentUncheckedCreateWithoutEmploymentsInput = {
    id: string
    name: string
    city: string
    state: string
    addressId?: string | null
    establishments?: EstablishmentUncheckedCreateNestedManyWithoutHealthDepartmentInput
  }

  export type HealthDepartmentCreateOrConnectWithoutEmploymentsInput = {
    where: HealthDepartmentWhereUniqueInput
    create: XOR<HealthDepartmentCreateWithoutEmploymentsInput, HealthDepartmentUncheckedCreateWithoutEmploymentsInput>
  }

  export type UserUpsertWithoutEmploymentsInput = {
    update: XOR<UserUpdateWithoutEmploymentsInput, UserUncheckedUpdateWithoutEmploymentsInput>
    create: XOR<UserCreateWithoutEmploymentsInput, UserUncheckedCreateWithoutEmploymentsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutEmploymentsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutEmploymentsInput, UserUncheckedUpdateWithoutEmploymentsInput>
  }

  export type UserUpdateWithoutEmploymentsInput = {
    cpfOrCns?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    birthDate?: DateTimeFieldUpdateOperationsInput | Date | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    race?: EnumRaceFieldUpdateOperationsInput | $Enums.Race
    role?: EnumUserRoleEnumFieldUpdateOperationsInput | $Enums.UserRoleEnum
    address?: AddressUpdateOneWithoutUsersNestedInput
    proceduresAsPatient?: ProcedureUpdateManyWithoutPatientNestedInput
    proceduresAsProfessional?: ProcedureUpdateManyWithoutProfessionalNestedInput
    proceduresEntered?: ProcedureUpdateManyWithoutEnteredByNestedInput
  }

  export type UserUncheckedUpdateWithoutEmploymentsInput = {
    cpfOrCns?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    birthDate?: DateTimeFieldUpdateOperationsInput | Date | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    race?: EnumRaceFieldUpdateOperationsInput | $Enums.Race
    addressId?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleEnumFieldUpdateOperationsInput | $Enums.UserRoleEnum
    proceduresAsPatient?: ProcedureUncheckedUpdateManyWithoutPatientNestedInput
    proceduresAsProfessional?: ProcedureUncheckedUpdateManyWithoutProfessionalNestedInput
    proceduresEntered?: ProcedureUncheckedUpdateManyWithoutEnteredByNestedInput
  }

  export type EstablishmentUpsertWithoutEmploymentsInput = {
    update: XOR<EstablishmentUpdateWithoutEmploymentsInput, EstablishmentUncheckedUpdateWithoutEmploymentsInput>
    create: XOR<EstablishmentCreateWithoutEmploymentsInput, EstablishmentUncheckedCreateWithoutEmploymentsInput>
    where?: EstablishmentWhereInput
  }

  export type EstablishmentUpdateToOneWithWhereWithoutEmploymentsInput = {
    where?: EstablishmentWhereInput
    data: XOR<EstablishmentUpdateWithoutEmploymentsInput, EstablishmentUncheckedUpdateWithoutEmploymentsInput>
  }

  export type EstablishmentUpdateWithoutEmploymentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    healthDepartment?: HealthDepartmentUpdateOneWithoutEstablishmentsNestedInput
    procedures?: ProcedureUpdateManyWithoutEstablishmentNestedInput
  }

  export type EstablishmentUncheckedUpdateWithoutEmploymentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    healthDepartmentId?: NullableStringFieldUpdateOperationsInput | string | null
    procedures?: ProcedureUncheckedUpdateManyWithoutEstablishmentNestedInput
  }

  export type HealthDepartmentUpsertWithoutEmploymentsInput = {
    update: XOR<HealthDepartmentUpdateWithoutEmploymentsInput, HealthDepartmentUncheckedUpdateWithoutEmploymentsInput>
    create: XOR<HealthDepartmentCreateWithoutEmploymentsInput, HealthDepartmentUncheckedCreateWithoutEmploymentsInput>
    where?: HealthDepartmentWhereInput
  }

  export type HealthDepartmentUpdateToOneWithWhereWithoutEmploymentsInput = {
    where?: HealthDepartmentWhereInput
    data: XOR<HealthDepartmentUpdateWithoutEmploymentsInput, HealthDepartmentUncheckedUpdateWithoutEmploymentsInput>
  }

  export type HealthDepartmentUpdateWithoutEmploymentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    address?: AddressUpdateOneWithoutHealthDepartmentsNestedInput
    establishments?: EstablishmentUpdateManyWithoutHealthDepartmentNestedInput
  }

  export type HealthDepartmentUncheckedUpdateWithoutEmploymentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    addressId?: NullableStringFieldUpdateOperationsInput | string | null
    establishments?: EstablishmentUncheckedUpdateManyWithoutHealthDepartmentNestedInput
  }

  export type AddressCreateWithoutUsersInput = {
    id?: string
    street: string
    city: string
    state: string
    zipCode: string
    neighborhood: string
    healthDepartments?: HealthDepartmentCreateNestedManyWithoutAddressInput
  }

  export type AddressUncheckedCreateWithoutUsersInput = {
    id?: string
    street: string
    city: string
    state: string
    zipCode: string
    neighborhood: string
    healthDepartments?: HealthDepartmentUncheckedCreateNestedManyWithoutAddressInput
  }

  export type AddressCreateOrConnectWithoutUsersInput = {
    where: AddressWhereUniqueInput
    create: XOR<AddressCreateWithoutUsersInput, AddressUncheckedCreateWithoutUsersInput>
  }

  export type ProcedureCreateWithoutPatientInput = {
    id?: string
    code: number
    date: Date | string
    establishment: EstablishmentCreateNestedOneWithoutProceduresInput
    professional: UserCreateNestedOneWithoutProceduresAsProfessionalInput
    enteredBy: UserCreateNestedOneWithoutProceduresEnteredInput
  }

  export type ProcedureUncheckedCreateWithoutPatientInput = {
    id?: string
    code: number
    date: Date | string
    establishmentId: string
    professionalCpf: string
    enteredByCpf: string
  }

  export type ProcedureCreateOrConnectWithoutPatientInput = {
    where: ProcedureWhereUniqueInput
    create: XOR<ProcedureCreateWithoutPatientInput, ProcedureUncheckedCreateWithoutPatientInput>
  }

  export type ProcedureCreateManyPatientInputEnvelope = {
    data: ProcedureCreateManyPatientInput | ProcedureCreateManyPatientInput[]
    skipDuplicates?: boolean
  }

  export type ProcedureCreateWithoutProfessionalInput = {
    id?: string
    code: number
    date: Date | string
    establishment: EstablishmentCreateNestedOneWithoutProceduresInput
    patient: UserCreateNestedOneWithoutProceduresAsPatientInput
    enteredBy: UserCreateNestedOneWithoutProceduresEnteredInput
  }

  export type ProcedureUncheckedCreateWithoutProfessionalInput = {
    id?: string
    code: number
    date: Date | string
    establishmentId: string
    patientCpf: string
    enteredByCpf: string
  }

  export type ProcedureCreateOrConnectWithoutProfessionalInput = {
    where: ProcedureWhereUniqueInput
    create: XOR<ProcedureCreateWithoutProfessionalInput, ProcedureUncheckedCreateWithoutProfessionalInput>
  }

  export type ProcedureCreateManyProfessionalInputEnvelope = {
    data: ProcedureCreateManyProfessionalInput | ProcedureCreateManyProfessionalInput[]
    skipDuplicates?: boolean
  }

  export type ProcedureCreateWithoutEnteredByInput = {
    id?: string
    code: number
    date: Date | string
    establishment: EstablishmentCreateNestedOneWithoutProceduresInput
    patient: UserCreateNestedOneWithoutProceduresAsPatientInput
    professional: UserCreateNestedOneWithoutProceduresAsProfessionalInput
  }

  export type ProcedureUncheckedCreateWithoutEnteredByInput = {
    id?: string
    code: number
    date: Date | string
    establishmentId: string
    patientCpf: string
    professionalCpf: string
  }

  export type ProcedureCreateOrConnectWithoutEnteredByInput = {
    where: ProcedureWhereUniqueInput
    create: XOR<ProcedureCreateWithoutEnteredByInput, ProcedureUncheckedCreateWithoutEnteredByInput>
  }

  export type ProcedureCreateManyEnteredByInputEnvelope = {
    data: ProcedureCreateManyEnteredByInput | ProcedureCreateManyEnteredByInput[]
    skipDuplicates?: boolean
  }

  export type EmploymentCreateWithoutUserInput = {
    id?: string
    type: $Enums.EmploymentType
    role: string
    hiredAt: Date | string
    firedAt?: Date | string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    establishment?: EstablishmentCreateNestedOneWithoutEmploymentsInput
    healthDepartment?: HealthDepartmentCreateNestedOneWithoutEmploymentsInput
  }

  export type EmploymentUncheckedCreateWithoutUserInput = {
    id?: string
    type: $Enums.EmploymentType
    establishmentId?: string | null
    healthDepartmentId?: string | null
    role: string
    hiredAt: Date | string
    firedAt?: Date | string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type EmploymentCreateOrConnectWithoutUserInput = {
    where: EmploymentWhereUniqueInput
    create: XOR<EmploymentCreateWithoutUserInput, EmploymentUncheckedCreateWithoutUserInput>
  }

  export type EmploymentCreateManyUserInputEnvelope = {
    data: EmploymentCreateManyUserInput | EmploymentCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type AddressUpsertWithoutUsersInput = {
    update: XOR<AddressUpdateWithoutUsersInput, AddressUncheckedUpdateWithoutUsersInput>
    create: XOR<AddressCreateWithoutUsersInput, AddressUncheckedCreateWithoutUsersInput>
    where?: AddressWhereInput
  }

  export type AddressUpdateToOneWithWhereWithoutUsersInput = {
    where?: AddressWhereInput
    data: XOR<AddressUpdateWithoutUsersInput, AddressUncheckedUpdateWithoutUsersInput>
  }

  export type AddressUpdateWithoutUsersInput = {
    id?: StringFieldUpdateOperationsInput | string
    street?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    zipCode?: StringFieldUpdateOperationsInput | string
    neighborhood?: StringFieldUpdateOperationsInput | string
    healthDepartments?: HealthDepartmentUpdateManyWithoutAddressNestedInput
  }

  export type AddressUncheckedUpdateWithoutUsersInput = {
    id?: StringFieldUpdateOperationsInput | string
    street?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    zipCode?: StringFieldUpdateOperationsInput | string
    neighborhood?: StringFieldUpdateOperationsInput | string
    healthDepartments?: HealthDepartmentUncheckedUpdateManyWithoutAddressNestedInput
  }

  export type ProcedureUpsertWithWhereUniqueWithoutPatientInput = {
    where: ProcedureWhereUniqueInput
    update: XOR<ProcedureUpdateWithoutPatientInput, ProcedureUncheckedUpdateWithoutPatientInput>
    create: XOR<ProcedureCreateWithoutPatientInput, ProcedureUncheckedCreateWithoutPatientInput>
  }

  export type ProcedureUpdateWithWhereUniqueWithoutPatientInput = {
    where: ProcedureWhereUniqueInput
    data: XOR<ProcedureUpdateWithoutPatientInput, ProcedureUncheckedUpdateWithoutPatientInput>
  }

  export type ProcedureUpdateManyWithWhereWithoutPatientInput = {
    where: ProcedureScalarWhereInput
    data: XOR<ProcedureUpdateManyMutationInput, ProcedureUncheckedUpdateManyWithoutPatientInput>
  }

  export type ProcedureUpsertWithWhereUniqueWithoutProfessionalInput = {
    where: ProcedureWhereUniqueInput
    update: XOR<ProcedureUpdateWithoutProfessionalInput, ProcedureUncheckedUpdateWithoutProfessionalInput>
    create: XOR<ProcedureCreateWithoutProfessionalInput, ProcedureUncheckedCreateWithoutProfessionalInput>
  }

  export type ProcedureUpdateWithWhereUniqueWithoutProfessionalInput = {
    where: ProcedureWhereUniqueInput
    data: XOR<ProcedureUpdateWithoutProfessionalInput, ProcedureUncheckedUpdateWithoutProfessionalInput>
  }

  export type ProcedureUpdateManyWithWhereWithoutProfessionalInput = {
    where: ProcedureScalarWhereInput
    data: XOR<ProcedureUpdateManyMutationInput, ProcedureUncheckedUpdateManyWithoutProfessionalInput>
  }

  export type ProcedureUpsertWithWhereUniqueWithoutEnteredByInput = {
    where: ProcedureWhereUniqueInput
    update: XOR<ProcedureUpdateWithoutEnteredByInput, ProcedureUncheckedUpdateWithoutEnteredByInput>
    create: XOR<ProcedureCreateWithoutEnteredByInput, ProcedureUncheckedCreateWithoutEnteredByInput>
  }

  export type ProcedureUpdateWithWhereUniqueWithoutEnteredByInput = {
    where: ProcedureWhereUniqueInput
    data: XOR<ProcedureUpdateWithoutEnteredByInput, ProcedureUncheckedUpdateWithoutEnteredByInput>
  }

  export type ProcedureUpdateManyWithWhereWithoutEnteredByInput = {
    where: ProcedureScalarWhereInput
    data: XOR<ProcedureUpdateManyMutationInput, ProcedureUncheckedUpdateManyWithoutEnteredByInput>
  }

  export type EmploymentUpsertWithWhereUniqueWithoutUserInput = {
    where: EmploymentWhereUniqueInput
    update: XOR<EmploymentUpdateWithoutUserInput, EmploymentUncheckedUpdateWithoutUserInput>
    create: XOR<EmploymentCreateWithoutUserInput, EmploymentUncheckedCreateWithoutUserInput>
  }

  export type EmploymentUpdateWithWhereUniqueWithoutUserInput = {
    where: EmploymentWhereUniqueInput
    data: XOR<EmploymentUpdateWithoutUserInput, EmploymentUncheckedUpdateWithoutUserInput>
  }

  export type EmploymentUpdateManyWithWhereWithoutUserInput = {
    where: EmploymentScalarWhereInput
    data: XOR<EmploymentUpdateManyMutationInput, EmploymentUncheckedUpdateManyWithoutUserInput>
  }

  export type EstablishmentCreateWithoutProceduresInput = {
    id: string
    name: string
    healthDepartment?: HealthDepartmentCreateNestedOneWithoutEstablishmentsInput
    employments?: EmploymentCreateNestedManyWithoutEstablishmentInput
  }

  export type EstablishmentUncheckedCreateWithoutProceduresInput = {
    id: string
    name: string
    healthDepartmentId?: string | null
    employments?: EmploymentUncheckedCreateNestedManyWithoutEstablishmentInput
  }

  export type EstablishmentCreateOrConnectWithoutProceduresInput = {
    where: EstablishmentWhereUniqueInput
    create: XOR<EstablishmentCreateWithoutProceduresInput, EstablishmentUncheckedCreateWithoutProceduresInput>
  }

  export type UserCreateWithoutProceduresAsPatientInput = {
    cpfOrCns: string
    name: string
    password: string
    birthDate: Date | string
    phone?: string | null
    email?: string | null
    race: $Enums.Race
    role: $Enums.UserRoleEnum
    address?: AddressCreateNestedOneWithoutUsersInput
    proceduresAsProfessional?: ProcedureCreateNestedManyWithoutProfessionalInput
    proceduresEntered?: ProcedureCreateNestedManyWithoutEnteredByInput
    employments?: EmploymentCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutProceduresAsPatientInput = {
    cpfOrCns: string
    name: string
    password: string
    birthDate: Date | string
    phone?: string | null
    email?: string | null
    race: $Enums.Race
    addressId?: string | null
    role: $Enums.UserRoleEnum
    proceduresAsProfessional?: ProcedureUncheckedCreateNestedManyWithoutProfessionalInput
    proceduresEntered?: ProcedureUncheckedCreateNestedManyWithoutEnteredByInput
    employments?: EmploymentUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutProceduresAsPatientInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutProceduresAsPatientInput, UserUncheckedCreateWithoutProceduresAsPatientInput>
  }

  export type UserCreateWithoutProceduresAsProfessionalInput = {
    cpfOrCns: string
    name: string
    password: string
    birthDate: Date | string
    phone?: string | null
    email?: string | null
    race: $Enums.Race
    role: $Enums.UserRoleEnum
    address?: AddressCreateNestedOneWithoutUsersInput
    proceduresAsPatient?: ProcedureCreateNestedManyWithoutPatientInput
    proceduresEntered?: ProcedureCreateNestedManyWithoutEnteredByInput
    employments?: EmploymentCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutProceduresAsProfessionalInput = {
    cpfOrCns: string
    name: string
    password: string
    birthDate: Date | string
    phone?: string | null
    email?: string | null
    race: $Enums.Race
    addressId?: string | null
    role: $Enums.UserRoleEnum
    proceduresAsPatient?: ProcedureUncheckedCreateNestedManyWithoutPatientInput
    proceduresEntered?: ProcedureUncheckedCreateNestedManyWithoutEnteredByInput
    employments?: EmploymentUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutProceduresAsProfessionalInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutProceduresAsProfessionalInput, UserUncheckedCreateWithoutProceduresAsProfessionalInput>
  }

  export type UserCreateWithoutProceduresEnteredInput = {
    cpfOrCns: string
    name: string
    password: string
    birthDate: Date | string
    phone?: string | null
    email?: string | null
    race: $Enums.Race
    role: $Enums.UserRoleEnum
    address?: AddressCreateNestedOneWithoutUsersInput
    proceduresAsPatient?: ProcedureCreateNestedManyWithoutPatientInput
    proceduresAsProfessional?: ProcedureCreateNestedManyWithoutProfessionalInput
    employments?: EmploymentCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutProceduresEnteredInput = {
    cpfOrCns: string
    name: string
    password: string
    birthDate: Date | string
    phone?: string | null
    email?: string | null
    race: $Enums.Race
    addressId?: string | null
    role: $Enums.UserRoleEnum
    proceduresAsPatient?: ProcedureUncheckedCreateNestedManyWithoutPatientInput
    proceduresAsProfessional?: ProcedureUncheckedCreateNestedManyWithoutProfessionalInput
    employments?: EmploymentUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutProceduresEnteredInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutProceduresEnteredInput, UserUncheckedCreateWithoutProceduresEnteredInput>
  }

  export type EstablishmentUpsertWithoutProceduresInput = {
    update: XOR<EstablishmentUpdateWithoutProceduresInput, EstablishmentUncheckedUpdateWithoutProceduresInput>
    create: XOR<EstablishmentCreateWithoutProceduresInput, EstablishmentUncheckedCreateWithoutProceduresInput>
    where?: EstablishmentWhereInput
  }

  export type EstablishmentUpdateToOneWithWhereWithoutProceduresInput = {
    where?: EstablishmentWhereInput
    data: XOR<EstablishmentUpdateWithoutProceduresInput, EstablishmentUncheckedUpdateWithoutProceduresInput>
  }

  export type EstablishmentUpdateWithoutProceduresInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    healthDepartment?: HealthDepartmentUpdateOneWithoutEstablishmentsNestedInput
    employments?: EmploymentUpdateManyWithoutEstablishmentNestedInput
  }

  export type EstablishmentUncheckedUpdateWithoutProceduresInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    healthDepartmentId?: NullableStringFieldUpdateOperationsInput | string | null
    employments?: EmploymentUncheckedUpdateManyWithoutEstablishmentNestedInput
  }

  export type UserUpsertWithoutProceduresAsPatientInput = {
    update: XOR<UserUpdateWithoutProceduresAsPatientInput, UserUncheckedUpdateWithoutProceduresAsPatientInput>
    create: XOR<UserCreateWithoutProceduresAsPatientInput, UserUncheckedCreateWithoutProceduresAsPatientInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutProceduresAsPatientInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutProceduresAsPatientInput, UserUncheckedUpdateWithoutProceduresAsPatientInput>
  }

  export type UserUpdateWithoutProceduresAsPatientInput = {
    cpfOrCns?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    birthDate?: DateTimeFieldUpdateOperationsInput | Date | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    race?: EnumRaceFieldUpdateOperationsInput | $Enums.Race
    role?: EnumUserRoleEnumFieldUpdateOperationsInput | $Enums.UserRoleEnum
    address?: AddressUpdateOneWithoutUsersNestedInput
    proceduresAsProfessional?: ProcedureUpdateManyWithoutProfessionalNestedInput
    proceduresEntered?: ProcedureUpdateManyWithoutEnteredByNestedInput
    employments?: EmploymentUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutProceduresAsPatientInput = {
    cpfOrCns?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    birthDate?: DateTimeFieldUpdateOperationsInput | Date | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    race?: EnumRaceFieldUpdateOperationsInput | $Enums.Race
    addressId?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleEnumFieldUpdateOperationsInput | $Enums.UserRoleEnum
    proceduresAsProfessional?: ProcedureUncheckedUpdateManyWithoutProfessionalNestedInput
    proceduresEntered?: ProcedureUncheckedUpdateManyWithoutEnteredByNestedInput
    employments?: EmploymentUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserUpsertWithoutProceduresAsProfessionalInput = {
    update: XOR<UserUpdateWithoutProceduresAsProfessionalInput, UserUncheckedUpdateWithoutProceduresAsProfessionalInput>
    create: XOR<UserCreateWithoutProceduresAsProfessionalInput, UserUncheckedCreateWithoutProceduresAsProfessionalInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutProceduresAsProfessionalInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutProceduresAsProfessionalInput, UserUncheckedUpdateWithoutProceduresAsProfessionalInput>
  }

  export type UserUpdateWithoutProceduresAsProfessionalInput = {
    cpfOrCns?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    birthDate?: DateTimeFieldUpdateOperationsInput | Date | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    race?: EnumRaceFieldUpdateOperationsInput | $Enums.Race
    role?: EnumUserRoleEnumFieldUpdateOperationsInput | $Enums.UserRoleEnum
    address?: AddressUpdateOneWithoutUsersNestedInput
    proceduresAsPatient?: ProcedureUpdateManyWithoutPatientNestedInput
    proceduresEntered?: ProcedureUpdateManyWithoutEnteredByNestedInput
    employments?: EmploymentUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutProceduresAsProfessionalInput = {
    cpfOrCns?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    birthDate?: DateTimeFieldUpdateOperationsInput | Date | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    race?: EnumRaceFieldUpdateOperationsInput | $Enums.Race
    addressId?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleEnumFieldUpdateOperationsInput | $Enums.UserRoleEnum
    proceduresAsPatient?: ProcedureUncheckedUpdateManyWithoutPatientNestedInput
    proceduresEntered?: ProcedureUncheckedUpdateManyWithoutEnteredByNestedInput
    employments?: EmploymentUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserUpsertWithoutProceduresEnteredInput = {
    update: XOR<UserUpdateWithoutProceduresEnteredInput, UserUncheckedUpdateWithoutProceduresEnteredInput>
    create: XOR<UserCreateWithoutProceduresEnteredInput, UserUncheckedCreateWithoutProceduresEnteredInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutProceduresEnteredInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutProceduresEnteredInput, UserUncheckedUpdateWithoutProceduresEnteredInput>
  }

  export type UserUpdateWithoutProceduresEnteredInput = {
    cpfOrCns?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    birthDate?: DateTimeFieldUpdateOperationsInput | Date | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    race?: EnumRaceFieldUpdateOperationsInput | $Enums.Race
    role?: EnumUserRoleEnumFieldUpdateOperationsInput | $Enums.UserRoleEnum
    address?: AddressUpdateOneWithoutUsersNestedInput
    proceduresAsPatient?: ProcedureUpdateManyWithoutPatientNestedInput
    proceduresAsProfessional?: ProcedureUpdateManyWithoutProfessionalNestedInput
    employments?: EmploymentUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutProceduresEnteredInput = {
    cpfOrCns?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    birthDate?: DateTimeFieldUpdateOperationsInput | Date | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    race?: EnumRaceFieldUpdateOperationsInput | $Enums.Race
    addressId?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleEnumFieldUpdateOperationsInput | $Enums.UserRoleEnum
    proceduresAsPatient?: ProcedureUncheckedUpdateManyWithoutPatientNestedInput
    proceduresAsProfessional?: ProcedureUncheckedUpdateManyWithoutProfessionalNestedInput
    employments?: EmploymentUncheckedUpdateManyWithoutUserNestedInput
  }

  export type EstablishmentCreateManyHealthDepartmentInput = {
    id: string
    name: string
  }

  export type EmploymentCreateManyHealthDepartmentInput = {
    id?: string
    userCpf: string
    type: $Enums.EmploymentType
    establishmentId?: string | null
    role: string
    hiredAt: Date | string
    firedAt?: Date | string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type EstablishmentUpdateWithoutHealthDepartmentInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    procedures?: ProcedureUpdateManyWithoutEstablishmentNestedInput
    employments?: EmploymentUpdateManyWithoutEstablishmentNestedInput
  }

  export type EstablishmentUncheckedUpdateWithoutHealthDepartmentInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    procedures?: ProcedureUncheckedUpdateManyWithoutEstablishmentNestedInput
    employments?: EmploymentUncheckedUpdateManyWithoutEstablishmentNestedInput
  }

  export type EstablishmentUncheckedUpdateManyWithoutHealthDepartmentInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
  }

  export type EmploymentUpdateWithoutHealthDepartmentInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumEmploymentTypeFieldUpdateOperationsInput | $Enums.EmploymentType
    role?: StringFieldUpdateOperationsInput | string
    hiredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    firedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutEmploymentsNestedInput
    establishment?: EstablishmentUpdateOneWithoutEmploymentsNestedInput
  }

  export type EmploymentUncheckedUpdateWithoutHealthDepartmentInput = {
    id?: StringFieldUpdateOperationsInput | string
    userCpf?: StringFieldUpdateOperationsInput | string
    type?: EnumEmploymentTypeFieldUpdateOperationsInput | $Enums.EmploymentType
    establishmentId?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    hiredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    firedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EmploymentUncheckedUpdateManyWithoutHealthDepartmentInput = {
    id?: StringFieldUpdateOperationsInput | string
    userCpf?: StringFieldUpdateOperationsInput | string
    type?: EnumEmploymentTypeFieldUpdateOperationsInput | $Enums.EmploymentType
    establishmentId?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    hiredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    firedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ProcedureCreateManyEstablishmentInput = {
    id?: string
    code: number
    date: Date | string
    patientCpf: string
    professionalCpf: string
    enteredByCpf: string
  }

  export type EmploymentCreateManyEstablishmentInput = {
    id?: string
    userCpf: string
    type: $Enums.EmploymentType
    healthDepartmentId?: string | null
    role: string
    hiredAt: Date | string
    firedAt?: Date | string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProcedureUpdateWithoutEstablishmentInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    patient?: UserUpdateOneRequiredWithoutProceduresAsPatientNestedInput
    professional?: UserUpdateOneRequiredWithoutProceduresAsProfessionalNestedInput
    enteredBy?: UserUpdateOneRequiredWithoutProceduresEnteredNestedInput
  }

  export type ProcedureUncheckedUpdateWithoutEstablishmentInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    patientCpf?: StringFieldUpdateOperationsInput | string
    professionalCpf?: StringFieldUpdateOperationsInput | string
    enteredByCpf?: StringFieldUpdateOperationsInput | string
  }

  export type ProcedureUncheckedUpdateManyWithoutEstablishmentInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    patientCpf?: StringFieldUpdateOperationsInput | string
    professionalCpf?: StringFieldUpdateOperationsInput | string
    enteredByCpf?: StringFieldUpdateOperationsInput | string
  }

  export type EmploymentUpdateWithoutEstablishmentInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumEmploymentTypeFieldUpdateOperationsInput | $Enums.EmploymentType
    role?: StringFieldUpdateOperationsInput | string
    hiredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    firedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutEmploymentsNestedInput
    healthDepartment?: HealthDepartmentUpdateOneWithoutEmploymentsNestedInput
  }

  export type EmploymentUncheckedUpdateWithoutEstablishmentInput = {
    id?: StringFieldUpdateOperationsInput | string
    userCpf?: StringFieldUpdateOperationsInput | string
    type?: EnumEmploymentTypeFieldUpdateOperationsInput | $Enums.EmploymentType
    healthDepartmentId?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    hiredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    firedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EmploymentUncheckedUpdateManyWithoutEstablishmentInput = {
    id?: StringFieldUpdateOperationsInput | string
    userCpf?: StringFieldUpdateOperationsInput | string
    type?: EnumEmploymentTypeFieldUpdateOperationsInput | $Enums.EmploymentType
    healthDepartmentId?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    hiredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    firedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserCreateManyAddressInput = {
    cpfOrCns: string
    name: string
    password: string
    birthDate: Date | string
    phone?: string | null
    email?: string | null
    race: $Enums.Race
    role: $Enums.UserRoleEnum
  }

  export type HealthDepartmentCreateManyAddressInput = {
    id: string
    name: string
    city: string
    state: string
  }

  export type UserUpdateWithoutAddressInput = {
    cpfOrCns?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    birthDate?: DateTimeFieldUpdateOperationsInput | Date | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    race?: EnumRaceFieldUpdateOperationsInput | $Enums.Race
    role?: EnumUserRoleEnumFieldUpdateOperationsInput | $Enums.UserRoleEnum
    proceduresAsPatient?: ProcedureUpdateManyWithoutPatientNestedInput
    proceduresAsProfessional?: ProcedureUpdateManyWithoutProfessionalNestedInput
    proceduresEntered?: ProcedureUpdateManyWithoutEnteredByNestedInput
    employments?: EmploymentUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutAddressInput = {
    cpfOrCns?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    birthDate?: DateTimeFieldUpdateOperationsInput | Date | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    race?: EnumRaceFieldUpdateOperationsInput | $Enums.Race
    role?: EnumUserRoleEnumFieldUpdateOperationsInput | $Enums.UserRoleEnum
    proceduresAsPatient?: ProcedureUncheckedUpdateManyWithoutPatientNestedInput
    proceduresAsProfessional?: ProcedureUncheckedUpdateManyWithoutProfessionalNestedInput
    proceduresEntered?: ProcedureUncheckedUpdateManyWithoutEnteredByNestedInput
    employments?: EmploymentUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateManyWithoutAddressInput = {
    cpfOrCns?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    birthDate?: DateTimeFieldUpdateOperationsInput | Date | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    race?: EnumRaceFieldUpdateOperationsInput | $Enums.Race
    role?: EnumUserRoleEnumFieldUpdateOperationsInput | $Enums.UserRoleEnum
  }

  export type HealthDepartmentUpdateWithoutAddressInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    establishments?: EstablishmentUpdateManyWithoutHealthDepartmentNestedInput
    employments?: EmploymentUpdateManyWithoutHealthDepartmentNestedInput
  }

  export type HealthDepartmentUncheckedUpdateWithoutAddressInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
    establishments?: EstablishmentUncheckedUpdateManyWithoutHealthDepartmentNestedInput
    employments?: EmploymentUncheckedUpdateManyWithoutHealthDepartmentNestedInput
  }

  export type HealthDepartmentUncheckedUpdateManyWithoutAddressInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    city?: StringFieldUpdateOperationsInput | string
    state?: StringFieldUpdateOperationsInput | string
  }

  export type ProcedureCreateManyPatientInput = {
    id?: string
    code: number
    date: Date | string
    establishmentId: string
    professionalCpf: string
    enteredByCpf: string
  }

  export type ProcedureCreateManyProfessionalInput = {
    id?: string
    code: number
    date: Date | string
    establishmentId: string
    patientCpf: string
    enteredByCpf: string
  }

  export type ProcedureCreateManyEnteredByInput = {
    id?: string
    code: number
    date: Date | string
    establishmentId: string
    patientCpf: string
    professionalCpf: string
  }

  export type EmploymentCreateManyUserInput = {
    id?: string
    type: $Enums.EmploymentType
    establishmentId?: string | null
    healthDepartmentId?: string | null
    role: string
    hiredAt: Date | string
    firedAt?: Date | string | null
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ProcedureUpdateWithoutPatientInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    establishment?: EstablishmentUpdateOneRequiredWithoutProceduresNestedInput
    professional?: UserUpdateOneRequiredWithoutProceduresAsProfessionalNestedInput
    enteredBy?: UserUpdateOneRequiredWithoutProceduresEnteredNestedInput
  }

  export type ProcedureUncheckedUpdateWithoutPatientInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    establishmentId?: StringFieldUpdateOperationsInput | string
    professionalCpf?: StringFieldUpdateOperationsInput | string
    enteredByCpf?: StringFieldUpdateOperationsInput | string
  }

  export type ProcedureUncheckedUpdateManyWithoutPatientInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    establishmentId?: StringFieldUpdateOperationsInput | string
    professionalCpf?: StringFieldUpdateOperationsInput | string
    enteredByCpf?: StringFieldUpdateOperationsInput | string
  }

  export type ProcedureUpdateWithoutProfessionalInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    establishment?: EstablishmentUpdateOneRequiredWithoutProceduresNestedInput
    patient?: UserUpdateOneRequiredWithoutProceduresAsPatientNestedInput
    enteredBy?: UserUpdateOneRequiredWithoutProceduresEnteredNestedInput
  }

  export type ProcedureUncheckedUpdateWithoutProfessionalInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    establishmentId?: StringFieldUpdateOperationsInput | string
    patientCpf?: StringFieldUpdateOperationsInput | string
    enteredByCpf?: StringFieldUpdateOperationsInput | string
  }

  export type ProcedureUncheckedUpdateManyWithoutProfessionalInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    establishmentId?: StringFieldUpdateOperationsInput | string
    patientCpf?: StringFieldUpdateOperationsInput | string
    enteredByCpf?: StringFieldUpdateOperationsInput | string
  }

  export type ProcedureUpdateWithoutEnteredByInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    establishment?: EstablishmentUpdateOneRequiredWithoutProceduresNestedInput
    patient?: UserUpdateOneRequiredWithoutProceduresAsPatientNestedInput
    professional?: UserUpdateOneRequiredWithoutProceduresAsProfessionalNestedInput
  }

  export type ProcedureUncheckedUpdateWithoutEnteredByInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    establishmentId?: StringFieldUpdateOperationsInput | string
    patientCpf?: StringFieldUpdateOperationsInput | string
    professionalCpf?: StringFieldUpdateOperationsInput | string
  }

  export type ProcedureUncheckedUpdateManyWithoutEnteredByInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    establishmentId?: StringFieldUpdateOperationsInput | string
    patientCpf?: StringFieldUpdateOperationsInput | string
    professionalCpf?: StringFieldUpdateOperationsInput | string
  }

  export type EmploymentUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumEmploymentTypeFieldUpdateOperationsInput | $Enums.EmploymentType
    role?: StringFieldUpdateOperationsInput | string
    hiredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    firedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    establishment?: EstablishmentUpdateOneWithoutEmploymentsNestedInput
    healthDepartment?: HealthDepartmentUpdateOneWithoutEmploymentsNestedInput
  }

  export type EmploymentUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumEmploymentTypeFieldUpdateOperationsInput | $Enums.EmploymentType
    establishmentId?: NullableStringFieldUpdateOperationsInput | string | null
    healthDepartmentId?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    hiredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    firedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EmploymentUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    type?: EnumEmploymentTypeFieldUpdateOperationsInput | $Enums.EmploymentType
    establishmentId?: NullableStringFieldUpdateOperationsInput | string | null
    healthDepartmentId?: NullableStringFieldUpdateOperationsInput | string | null
    role?: StringFieldUpdateOperationsInput | string
    hiredAt?: DateTimeFieldUpdateOperationsInput | Date | string
    firedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}