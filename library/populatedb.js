#! /usr/bin/env node

console.log(
  'This script populates some test books, authors, foods and bookinstances to your database. Specified database as argument - e.g.: node populatedb "mongodb+srv://cooluser:coolpassword@cluster0.cojoign.mongodb.net/local_library?retryWrites=true&w=majority&appName=Cluster0"'
);

// Get arguments passed on command line
const userArgs = process.argv.slice(2);

const Food = require("./models/food");

const foods = [];

const mongoose = require("mongoose");

const mongoDB = userArgs[0];

main().catch((err) => console.log(err));

async function main() {
  console.log("Debug: About to connect");
  await mongoose.connect(mongoDB);
  console.log("Debug: Should be connected?");

  await createFoods();

  console.log("Debug: Closing mongoose");
  await mongoose.connection.close();
}

async function foodCreate(index, name, composition, price, quantity) {
  const fooddetail = { name: name, composition: composition, price: price, quantity: quantity }
  const food = new Food(fooddetail);
  await food.save();
  foods[index] = food;
  console.log(`Added food: ${name}`);
}

async function createFoods() {
  console.log("Adding foods");
  await Promise.all([
    foodCreate(0, "Batata Frita", "Batata", 20, 60),
    foodCreate(1, "Marmita Média Cantina", "2 Carnes, arroz, feijão, massa, salada e mais", 22, 1),
    foodCreate(2, "Açaí", "Açaizeiro", 25, 1),
  ]);
}

