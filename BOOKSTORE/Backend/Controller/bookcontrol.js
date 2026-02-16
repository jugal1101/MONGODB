import { BookModel } from "../Model/bookmodel.js";

export const addBook = async (req, res) => {
  try {
    const Result = await BookModel.create(req.body);
    res.json({ message: "Book Added !", Result });
  } catch (err) {
    res.json({ message: "Book Not Added !", err: err });
  }
};

export const readBook = async (req, res) => {
  try {
    const ReadData = await BookModel.find();
    res.json(ReadData);
    console.log("Book get successfully!");
  } catch (err) {
    res.json({ message: "Book Not Show ! !", err: err });
  }
};

export const UpdateBook = async (req, res) => {
  try {
    const updateData = await BookModel.findByIdAndUpdate(
      req.params.id,
      req.body,
    );
    res.json(`Data Updated Successfully !`);
  } catch (err) {
    console.log("Book Not Updated !", err);
  }
};

export const DeleteBook = async (req, res) => {
  try {
    const DeleteBook = await BookModel.findByIdAndDelete(req.params.id);
    res.json(`Book Deleted Successfully !`);
  } catch (err) {
    console.log("Book Not Deleted !", err);
  }
};
