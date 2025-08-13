import BaseRepository from "../repository/base/Base.js";
import Tax from "../entities/Tax.js";
import Transaction from "../entities/Transaction.js";
export default class CarService {
  constructor({ cars }) {
    this._carRepository = new BaseRepository({ file: cars })
    this._taxBasedOnAge = Tax.taxBasedOnAge
    this.currencyFormat = new Intl.NumberFormat("pt-br", { style: "currency", currency: "BRL" })
  }

  getRandomPositionFromArray(list) {
    const listLength = list.length
    return Math.floor(Math.random() * listLength)
  }

  chooseRandomCar(carCategory) {
    const randomCarIndex = this.getRandomPositionFromArray(carCategory.carIds)
    const carId = carCategory.carIds[randomCarIndex]
    return carId
  }

  async getAvailableCar(carCategory) {
    const carId = this.chooseRandomCar(carCategory)
    const car = await this._carRepository.find(carId)
    return car
  }

  calculateFinalPrice(customer, carCategory, numberOfDays) {
    const { age } = customer
    const { price } = carCategory
    const { then: tax } = this._taxBasedOnAge.find((tax) => age >= tax.from && age <= tax.to)
    const finalPrice = ((tax * price) * numberOfDays)
    const formatedPrice = this.currencyFormat.format(finalPrice)
    return formatedPrice
  }

  async rent(customer, carCategory, numberOfDays) {
    const car = await this.getAvailableCar(carCategory)
    const finalPrice = this.calculateFinalPrice(customer, carCategory, numberOfDays)
    const today = new Date()
    today.setDate(today.getDate() + numberOfDays)
    const options = {
      year: "numeric",
      month: "long",
      day: "numeric"
    }
    const dueDate = today.toLocaleDateString("pt-br", options)

    const transaction = new Transaction({
      customer,
      car,
      amount:finalPrice,
      dueDate
    })
    
    return transaction
  }
}