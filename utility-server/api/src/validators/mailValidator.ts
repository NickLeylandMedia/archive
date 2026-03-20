//Import Statement
import Ajv from "ajv";

//Ajv Instance
const ajv = new Ajv();

//Schema
const mailSchema = {
  type: "object",
  properties: {
    source: { type: "string" },
    from: { type: "string" },
    subject: { type: "string" },
    message: { type: "string" },
  },
  required: ["source", "from", "subject", "message"],
  additionalProperties: false,
};

/* Validator Functions */
function validateMail(body: any) {
  //Validator
  const mailValidator = ajv.compile(mailSchema);
  //Validate
  const valid = mailValidator(body);
  //Function Returns
  if (valid) {
    return true;
  }
  if (!valid) {
    return false;
  }
}
/* End Validator Functions */

export { validateMail };
