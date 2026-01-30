const bcrypt = require("bcrypt");

(async () => {
  const password = "cohaaf@001";
  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash(password, salt);
  console.log("Hashed password:", hash);
})();
