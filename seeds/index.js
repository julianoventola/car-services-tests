import { faker } from "@faker-js/faker";
import Car from "../src/entities/Car.js";
import CarCategory from "../src/entities/CarCategory.js";
import Customer from "../src/entities/Customer.js";

import path from "node:path";
import { fileURLToPath } from "node:url";
import { writeFile } from "node:fs/promises";

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const seedsBaseFolder = path.join(__dirname, "..", "database")
const ITEMS_AMOUNT = 2

const carCategory = new CarCategory({
  id: faker.string.uuid(),
  name: faker.vehicle.type(),
  carIds: [],
  price: Number(faker.finance.amount(20, 100))
})

const cars = []
const customers = []

for (let index = 0; index < ITEMS_AMOUNT; index++) {
  const car = new Car({
    id: faker.string.uuid(),
    name: faker.vehicle.model(),
    available: true,
    gasAvailable: true,
    releaseYear: faker.date.past().getFullYear()
  })
  carCategory._carIds.push(car._id);
  cars.push(car.getData())
  const customer = new Customer({
    id: faker.string.uuid(),
    name: faker.person.fullName(),
    age: faker.number.int({ min: 18, max: 50 })
  })
  customers.push(customer.getData())
}


; (async () => {
  await writeFile(path.join(seedsBaseFolder, "cars.json"), JSON.stringify(cars))
  await writeFile(path.join(seedsBaseFolder, "categories.json"), JSON.stringify([carCategory.getData()]))
  await writeFile(path.join(seedsBaseFolder, "customers.json"), JSON.stringify(customers))
  console.log("Database seeded!");
})()