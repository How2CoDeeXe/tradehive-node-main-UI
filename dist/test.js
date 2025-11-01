"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const prisma_1 = __importDefault(require("./prisma"));
async function main() {
    // ดึงข้อมูลทั้งหมดจากตาราง users
    const users = await prisma_1.default.users.findMany();
    console.log('📦 Users:', users);
}
main()
    .catch((e) => console.error('❌ Error:', e))
    .finally(async () => await prisma_1.default.$disconnect());
//# sourceMappingURL=test.js.map