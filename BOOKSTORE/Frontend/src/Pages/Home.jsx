import { useEffect, useState } from "react";
import api from "../services/api";
import BookForm from "../Components/BookForm";
import BookCard from "../Components/BookCard";
import Loader from "../Components/Loader";



export default function Home(){
const [books,setBooks] = useState([]);
const [loading,setLoading] = useState(true);


const fetchBooks = async () => {
const res = await api.get("/books");
setBooks(res.data);
setLoading(false);
};


useEffect(()=>{ fetchBooks(); },[]);


const addBook = async(data)=>{
await api.post("/books",data);
fetchBooks();
};


const deleteBook = async(id)=>{
await api.delete(`/books/${id}`);
fetchBooks();
};


if(loading) return <Loader/>;


return (
<div className="container">
<BookForm onAdd={addBook}/>


<div className="grid">
{books.map(book=>(
<BookCard key={book._id} book={book} onDelete={deleteBook}/>
))}
</div>
</div>
);
}