"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.pool = void 0;
exports.pingDatabase = pingDatabase;
require("dotenv/config");
const promise_1 = __importDefault(require("mysql2/promise"));
exports.pool = promise_1.default.createPool({
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'entc_timetable',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
});
async function pingDatabase() {
    await exports.pool.query('SELECT 1');
}
//# sourceMappingURL=db.js.map