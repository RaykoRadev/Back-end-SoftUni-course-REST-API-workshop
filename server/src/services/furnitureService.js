import Furniture from "../model/Furniture.js";

export default {
    create(data) {
        return Furniture.create(data);
    },

    getAll() {
        return Furniture.find().select({
            img: true,
            description: true,
            price: true,
        });
    },

    getOne(id) {
        return Furniture.findById(id);
    },

    edit(id, data) {
        return Furniture.findByIdAndUpdate(id, data, { runValidators: true });
    },

    delete(userId, itemId) {
        // return Furniture.findByIdAndDelete(itemId)
        return Furniture.deleteOne({ _ownerId: userId, _id: itemId });
    },
};
