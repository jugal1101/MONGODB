import mongoose from "mongoose";

const BookSchema = new mongoose.Schema(
    {
        title : {type : String ,  required : true},
        author : {type : String ,  required : true},
        price : {type : Number ,  required : true},
        category : {type : String},
    }, {timestamps : true}
);

export const BookModel =  mongoose.model("Book", BookSchema)