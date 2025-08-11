import { PGlite } from "@electric-sql/pglite";

// TODO This is not working, so we load the pg_ivm extension from the node_modules folder
// import { pg_ivm } from "@electric-sql/pglite/pg_ivm";
import net from "node:net";
import { fromNodeSocket } from "pg-gateway/node";

// Find the nearest node_modules folder
let nodeModulesPath = Deno.cwd();
while (true) {
  try {
    !Deno.statSync(nodeModulesPath + "/node_modules").isDirectory;
    break;
  } catch (e) {
    if (!nodeModulesPath || nodeModulesPath === "/") {
      throw new Error("Node modules not found");
    }
    nodeModulesPath = nodeModulesPath.split("/").slice(0, -1).join("/");
  }
}

const db = new PGlite(
  "memory://",
  {
    username: "postgres",
    database: "postgres",
    extensions: {
      // pg_ivm: pg_ivm,
      pg_ivm: new URL(
        nodeModulesPath +
          "/node_modules/@electric-sql/pglite/dist/pg_ivm.tar.gz",
        "file://",
      ),
    },
    debug: 1,
  },
);
await db.exec("CREATE EXTENSION IF NOT EXISTS pg_ivm;");

await db.exec(`
  CREATE TABLE IF NOT EXISTS test (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS test_other (
    id SERIAL PRIMARY KEY,
    other_id INTEGER NOT NULL REFERENCES test(id),
    other_field INTEGER NOT NULL
  );



  SELECT pgivm.create_immv('test_name_counts', 
    'SELECT name, count(*) as count FROM test GROUP BY name'
  )
`);

{
  // TODO: consider switching to pglite-socket once it works
  //       https://discord.com/channels/933657521581858818/1371976702674075780/1371992712076595250
  const server = net.createServer(async (socket) => {
    await fromNodeSocket(socket, {
      serverVersion: "16.3",

      auth: {
        // No password required
        method: "trust",
      },

      async onStartup() {
        // Wait for PGlite to be ready before further processing
        await db.waitReady;
      },

      // Hook into each client message
      async onMessage(data, { isAuthenticated }) {
        // Only forward messages to PGlite after authentication
        if (!isAuthenticated) {
          return;
        }

        // Forward raw message to PGlite and send response to client
        return await db.execProtocolRaw(data);
      },
    });
  });

  server.listen(5432, () => {
    console.info(`database: server listening on port 5432`);
  });
}
