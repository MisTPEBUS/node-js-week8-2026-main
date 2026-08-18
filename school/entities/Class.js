const { EntitySchema } = require("typeorm");

const Class = new EntitySchema({
  name: "Class",
  tableName: "CLASS",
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
module.exports = { Class };
