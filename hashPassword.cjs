const bcrypt = require("bcrypt");

(async () => {
  const password = "admin2626";
  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash(password, salt);
  console.log("Hashed password:", hash);
})();
