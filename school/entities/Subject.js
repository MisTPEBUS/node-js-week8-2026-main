const { EntitySchema } = require("typeorm");

const Subject = new EntitySchema({
  name: "Subject",
  tableName: "SUBJECT",
  columns: {
    id: {
      type: "uuid",
      primary: true,
      generated: "uuid",
    },
    name: {
      type: "varchar",
      length: 50,
      nullable: false,
    },
  },
});
module.exports = { Subject };
