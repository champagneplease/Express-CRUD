const fs = require("node:fs");

// PROJECT FUNCTIONS //

function readData() {
  try {
    const data = fs.readFileSync("./src/data/db.json");
    return JSON.parse(data);
  } catch (error) {
    console.log(error);
  }
}

function writeData(data) {
  try {
    fs.writeFileSync("./src/data/db.json", JSON.stringify(data));
  } catch (error) {
    console.log(error);
  }
}

module.exports = {
  readData,
  writeData,
};
