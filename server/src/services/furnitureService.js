import Furniture from "../model/Furniture.js";

export default {
    create(data) {
        return Furniture.create(data);
    },

    getAll() {
        return Furniture.find();
    },
};
