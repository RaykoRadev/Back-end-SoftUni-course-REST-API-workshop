import { Schema, Types, model } from "mongoose";

const furnitureSchema = new Schema({
    make: {
        type: String,
        required: [true, "Furniture make is reqiured!"],
        minLength: [4, "Furniture make has to be at least 4 characters long!"],
    },
    model: {
        type: String,
        required: [true, "Furniture model is reqiured!"],
        minLength: [4, "Furniture model has to be at least 4 characters long!"],
    },
    description: {
        type: String,
        required: [true, "Furniture description is reqiured!"],
        minLength: [
            10,
            "Furniture description has to be at least 10 characters long!",
        ],
    },
    year: {
        type: Number,
        required: [true, "Furniture year is reqiured!"],
        min: [1950, "Furniture year has to be after 1950!"],
        max: [2025, "Furniture year can not be unexisting!"],
    },
    price: {
        type: Number,
        required: [true, "Furniture price is reqiured!"],
        min: [0, "Furniture price has to be positive digit!"],
    },
    img: {
        type: String,
        required: [true, "Furniture url is reqiured!"],
    },
    material: {
        type: String,
        required: false,
        minLength: [
            4,
            "Furniture material has to be at least 4 characters long!",
        ],
    },
    _ownerId: { type: Types.ObjectId, ref: "User" },
});

const Furniture = model("Furniture", furnitureSchema);

export default Furniture;
