import { getConnection } from "./connection.ts";
import "./start-pglite.ts";

console.log("Waiting for 2 seconds before starting the main process...");
await new Promise((resolve) => setTimeout(resolve, 2000));

const connection = getConnection();

let index = 1;
let start = Date.now();
while (true) {
    // await connection.query(`BEGIN`);
    await connection.query(`INSERT INTO test (name) VALUES ('test ${index}')`);
    // await connection.query(`INSERT INTO test_other (other_id, other_field) VALUES (${index}, ${index})`);
    // await connection.query(`COMMIT`);
    await connection.query(`DELETE FROM test WHERE id = ${index}`);
    if (index % 100 === 0) {
        const count = await connection.query(`SELECT COUNT(*) FROM test`);
        const duration = Date.now() - start;
        console.log(`[#${index}] ops time ${duration}[ms] (rows: ${count.rows[0].count})`);
        start = Date.now();
    }
    // await new Promise((resolve) => setTimeout(resolve, 10));
    index++;
}
