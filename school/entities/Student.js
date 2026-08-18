const { EntitySchema } = require("typeorm");

const Student = new EntitySchema({
  name: "Student",
  tableName: "STUDENT",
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
    relation: {
      class: {
        type: "many-to-one",
        target: "Class",
        joinColumn: { name: "class_id" },
        nullable: false,
      },
    },
  },
});
module.exports = { Student };
