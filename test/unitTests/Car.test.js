import { expect } from "chai";
import Car from "../../src/entities/Car.js";
import validCar from "../mocks/valid-car.json" with {type: "json"};


describe('Car class base test', () => {
  it('should return the correct instance of Car', () => {
    const car = new Car(validCar)
    console.log(car);    expect(car).to.be.instanceOf(Car)
    expect(car._id).to.be.equal(validCar.id)
    expect(car._releaseYear).to.be.equal(validCar.releaseYear)
  });

   it('should return the all infos of a new Car', () => {
    const car = new Car(validCar)
    const carInfo = car.getData()
    expect(car).to.be.instanceOf(Car)
    expect(carInfo.id).to.be.equal(validCar.id)
  });
});