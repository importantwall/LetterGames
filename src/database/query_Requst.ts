import { IniDB } from "./Db_tables_Create";




export class query_request{

static async getDB() {
        const db = await IniDB();
        return db;
    }


static  searchGame()
{
console.log("Query");
}
}






