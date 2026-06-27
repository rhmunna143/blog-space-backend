import app from "./app.js";
import config from "./config/index.js";
import { prisma } from "./lib/prisma.js";

const initDB = async () => {
  try {
    await prisma.$connect();
    console.log("Database connected.");
  } catch (error) {
    console.error("Error connecting to database:", error);
    await prisma.$disconnect();
  }
};

initDB();



app.listen(config.port, () => {
  console.log(`Example app listening on port ${config.port}`);
});
