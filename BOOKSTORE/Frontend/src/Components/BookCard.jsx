 function BookCard({ book, onDelete }) {
return (
<div className="card">
<h3>{book.title}</h3>
<p>{book.author}</p>
<span>₹ {book.price}</span>


<button onClick={() => onDelete(book._id)}>Delete</button>
</div>
);
}

export default BookCard;