const express = require("express");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const PORT = Number(process.env.PORT || "5176");

const app = express();
app.use(express.json({ limit: "256kb" }));

app.use(express.static(ROOT));

app.listen(PORT, "0.0.0.0", () => {
  process.stdout.write("campusswap server: http://127.0.0.1:" + PORT + "/\n");
});
