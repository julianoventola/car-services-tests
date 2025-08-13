import BaseRepository from "../repository/base/Base.js";

export default class CarService {
  constructor({ cars }) {
    this._carRepository = new BaseRepository({ file: cars })
  }

  getRandomPositionFromArray(list) {
    const listLength = list.length
    return Math.floor(Math.random() * listLength)
  }

  chooseRandomCar(carCategory){
    const randomCarIndex = this.getRandomPositionFromArray(carCategory.carIds)
    const carId = carCategory.carIds[randomCarIndex]
    return carId
  }

  async getAvailableCar(carCategory) {
    const carId = this.chooseRandomCar(carCategory)
    const car = await this._carRepository.find(carId)
    return car
  }
}