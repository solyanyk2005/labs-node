const Ajv = require("ajv");
const ajv = new Ajv();

const schema = {
  type: "object",
  properties: {
    title: { type: "string" },
    author: { type: "string" },
    year: { type: "number" }
  },
  required: ["title", "author", "year"],
  additionalProperties: false
};

const validate = ajv.compile(schema);

module.exports = validate;