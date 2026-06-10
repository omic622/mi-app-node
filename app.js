const chalk = require("chalk");
const dayjs = require("dayjs");

// Formato de fecha y hora actual
const ahora = dayjs().format("DD/MM/YYYY HH:mm:ss");

// Mensaje de bienvenida en verde
console.log(chalk.green("Bienvenido a mi aplicación Node.js"));

// Mensaje con fecha en amarillo
console.log(chalk.yellow("Fecha y hora actual: " + ahora));