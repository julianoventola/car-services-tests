import Base from "./base/Base.js";
export default class CarCategory extends Base {
  constructor({ id, name, carIds, price }) {
    super({ id, name })
    this._carIds = carIds
    this._price = price
  }

  getData() {
    return {
      id: this._id,
      name: this._name,
      carIds: this._carIds,
      price: this._price
    }
  }
} 