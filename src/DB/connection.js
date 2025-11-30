import { Sequelize } from "sequelize";

export const sequelize = new Sequelize('orm', 'root', 'root', {
  host: 'localhost',
  dialect: 'mysql' 
});

export const connectionDB = async()=>{
    try {
  await sequelize.authenticate();
  console.log('Connection has been established successfully.');
} catch (error) {
  console.error('Unable to connect to the database:', error);
}
}
export const syncTables = async()=>{
    try {
  await sequelize.sync();
  console.log('Connection has been established successfully.');
} catch (error) {
  console.error('Unable to connect to the database:', error);
}
}