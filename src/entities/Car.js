import Base from "./base/Base.js";
export default class Car extends Base {
  constructor({ id, name, releaseYear, available, gasAvailable }) {
    super({ id, name })
    this._releaseYear = releaseYear
    this._available = available
    this._gasAvailable = gasAvailable
  }

  getData() {
    return {
      id: this._id,
      name: this._name,
      available: this._available,
      releaseYear: this._releaseYear,
      gasAvailable: this._gasAvailable
    }
  }
}