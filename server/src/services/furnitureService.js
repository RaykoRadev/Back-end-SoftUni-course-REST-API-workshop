import Furniture from "../model/Furniture.js";

export default {
    create(data) {
        return Furniture.create(data);
    },

    getAll(filter) {
        return Furniture.find(filter).select({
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

    delete(itemId, userId) {
        // return Furniture.findByIdAndDelete(itemId)
        return Furniture.deleteOne({ _ownerId: userId, _id: itemId });
    },
};
