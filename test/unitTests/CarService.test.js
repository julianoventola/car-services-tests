import { expect } from "chai";
import { createSandbox } from "sinon";
import CarService from "../../src/services/CarService.js";
import validCarCategory from "../mocks/valid-car-category.json" with {type: "json"};
import validCar from "../mocks/valid-car.json" with {type: "json"};
import validCustomer from "../mocks/valid-customer.json" with {type: "json"};

const carDatabase = "cars.json"
const mocks = {
  validCarCategory,
  validCar,
  validCustomer
}


describe('Car Service Suit Test', () => {

  let carService = {}
  let sandbox = {}

  describe('given a CAR CATEGORY:', () => {
    before(() => {
      carService = new CarService({
        cars: carDatabase
      })
    });

    beforeEach(() => {
      sandbox = createSandbox()
    });

    afterEach(() => {
      sandbox.restore()
    });

    it('should retrieve a random positon from an array', () => {
      const data = [0, 1, 2, 3, 4]
      const result = carService.getRandomPositionFromArray(data)
      expect(result).to.be.lte(data.length).and.be.gte(0)
    });

    it('should choose the first id from CARS IDS in CAR CATEGORY', () => {
      const carCategory = mocks.validCarCategory
      const carIndex = 0

      sandbox.stub(
        carService,
        carService.getRandomPositionFromArray.name
      ).returns(carIndex)

      const result = carService.chooseRandomCar(carCategory)
      const expected = carCategory.carIds[carIndex]

      expect(carService.getRandomPositionFromArray.calledOnce).to.be.ok
      expect(result).to.be.equal(expected)
    });

    it('should return an available CAR', async () => {
      const car = mocks.validCar
      const carCategory = Object.create(mocks.validCarCategory)
      carCategory.carIds = [car.id]

      sandbox.stub(
        carService._carRepository,
        carService._carRepository.find.name
      ).resolves(car)

      sandbox.spy(
        carService,
        carService.chooseRandomCar.name
      )

      const result = await carService.getAvailableCar(carCategory)
      const expected = car
      
      expect(carService.chooseRandomCar.calledOnce).to.be.ok
      expect(carService._carRepository.find.calledWithExactly(car.id)).to.be.ok
      expect(result).to.be.deep.equal(expected)
    });
  });

  describe('', () => {
    
  });
});