import Base from "./base/Base.js";
export default class Customer extends Base {
  constructor({ id, name, age }) {
    super({ id, name })
    this._age = age
  }

  getData() {
    return {
      id: this._id,
      name: this._name,
      age: this._age,
    }
  }
}