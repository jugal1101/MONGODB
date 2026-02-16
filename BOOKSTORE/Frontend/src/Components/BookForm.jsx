import { useState } from "react";


export default function BookForm({ onAdd }) {
const [data, setData] = useState({ title:"", author:"", price:"" });


const handleChange = e =>
setData({ ...data, [e.target.name]: e.target.value });


const submit = e => {
e.preventDefault();
onAdd(data);
setData({ title:"", author:"", price:"" });
};


return (
<form className="form" onSubmit={submit}>
<input name="title" placeholder="Book title" value={data.title} onChange={handleChange} required />
<input name="author" placeholder="Author" value={data.author} onChange={handleChange} required />
<input name="price" placeholder="Price" value={data.price} onChange={handleChange} required />
<button>Add Book</button>
</form>
);
}