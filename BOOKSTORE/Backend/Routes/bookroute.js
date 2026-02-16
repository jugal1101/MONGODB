import express from "express";
import {
  addBook,
  readBook,
  UpdateBook,
  DeleteBook,
} from "../Controller/bookcontrol.js";

const Router = express.Router();

Router.get("/books", readBook);
Router.post("/books", addBook);
Router.put("/books/:id", UpdateBook);
Router.delete("/books/:id", DeleteBook);

export default Router;
