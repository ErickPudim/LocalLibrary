#! /usr/bin/env node

console.log(
  'This script populates some test books, authors, books and bookinstances to your database. Specified database as argument - e.g.: node populatedb "mongodb+srv://cooluser:coolpassword@cluster0.cojoign.mongodb.net/local_library?retryWrites=true&w=majority&appName=Cluster0"'
);

// Get arguments passed on command line
const userArgs = process.argv.slice(2);

const Book = require("./models/book");
const Author = require("./models/author");
const Food = require("./models/food");
const BookInstance = require("./models/bookinstance");
const Genre = require("./models/genre");

const books = [];
const authors = [];
const food = [];
const bookinstance = [];
const genre = [];

const mongoose = require("mongoose");
const book = require("./models/book");

const mongoDB = userArgs[0];

main().catch((err) => console.log(err));

async function main() {
  console.log("Debug: About to connect");
  await mongoose.connect(mongoDB);
  console.log("Debug: Should be connected?");

  //await createBooks();
  //await createAuthors();
  //await createFoods();
  //await createGenres();
  //await createBookInstances();

  console.log("Debug: Closing mongoose");
  await mongoose.connection.close();
}

async function authorCreate(index, first_name, family_name, date_of_birth, date_of_death) {
  const authordetail = { first_name: first_name, family_name: family_name, date_of_birth: date_of_birth, date_of_death: date_of_death }
  const author = new Author(authordetail);
  await author.save();
  authors[index] = author;
  console.log(`Added author: ${first_name + " " + family_name}`);
}

async function createAuthors() {
  console.log("Adding authors");
  await Promise.all([
    
  ]);
}

async function bookCreate(index, title, author, summary, isbn, genre) {
  const bookdetail = { title: title, author: author, summary: summary, isbn: isbn, genre: genre }
  const book = new Book(bookdetail);
  await book.save();
  books[index] = book;
  console.log(`Added book: ${title}`);
}

async function createBooks() {
  console.log("Adding books");
  await Promise.all([
    
  ]);
}

async function bookInstanceCreate(index, book, imprint, status, due_back) {
  const bookinstancedetail = { book: book, imprint: imprint, status: status, due_back: due_back }
  const bookinstance = new BookInstance(bookinstancedetail);
  await bookinstance.save();
  bookinstances[index] = bookinstance;
  console.log(`Added bookinstance: ${book}`);
}

async function createBookInstances() {
  console.log("Adding bookinstances");
  await Promise.all([
    
  ]);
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
    
  ]);
}

async function genreCreate(index, name) {
  const genredetail = { name: name }
  const genre = new Genre(genredetail);
  await genre.save();
  genres[index] = genre;
  console.log(`Added genre: ${name}`);
}

async function createGenres() {
  console.log("Adding genres");
  await Promise.all([
    
  ]);
}



