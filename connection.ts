import type { PoolClient, PoolConfig } from "pg";
import pg from "pg";

export const getConnection = (
    creds?: PoolConfig
  ): pg.Pool => {
    if (!creds) {
      creds = {
        host: "localhost",
        user: "postgres",
        password: "postgres",
        database: "postgres",
        port: 5432,
      };
    }
  
    const MAX_CONNECTIONS = 1
  
    const pool = new pg.Pool({ ...creds, max: MAX_CONNECTIONS });
    pool.on("error", (err: unknown) =>
      console.error(err)
    );
    pool.on("connect", (_client: PoolClient) => {
      // On each new client initiated, need to register for error(this is a serious bug on pg, the client throw errors although it should not)
      // https://github.com/brianc/node-postgres/issues/2499#issuecomment-805477725
      _client.on("error", (err: Error) => {
        console.error(err);
      });
    });

    return pool;
  };