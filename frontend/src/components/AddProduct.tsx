import axios from "axios"
import { useEffect, useState } from "react"

const initialState = {
    id: null,
    name: "",
    category: "",
    price: 0,
    stock: 0,
}

const AddProduct = ({ handleSubmit, isEdit, editData, setEditData }) => {
    const [inputs, setInputs] = useState(initialState)

    useEffect(() => {
        if (editData) {
            setInputs({
                id: editData.id,
                name: editData.name,
                category: editData.category,
                price: editData.price,
                stock: editData.stock,
            })
        }

    }, [editData])

    return (
        <div className="addproduct-container">
            <h1>{isEdit ? "Edit Product" : "Add Product"}</h1>
            <form action="" onSubmit={(e) => {
                e.preventDefault(), handleSubmit(inputs), setEditData(null), setInputs(initialState);
            }}>
                <div>
                    <input type="number" id="id" name="id" value={inputs.id || ""} placeholder="ID" onChange={(e) => setInputs(({ ...inputs, [e.target.name]: e.target.value }))} required />
                    <input type="text" id="name" name="name" value={inputs.name || ""} placeholder="name" onChange={(e) => setInputs(({ ...inputs, [e.target.name]: e.target.value }))} required />
                    <input type="text" id="category" name="category" value={inputs.category || ""} placeholder="category" onChange={(e) => setInputs(({ ...inputs, [e.target.name]: e.target.value }))} required />
                    <input type="number" id="price" name="price" value={inputs.price || ""} placeholder="price" onChange={(e) => setInputs(({ ...inputs, [e.target.name]: e.target.value }))} required />
                    <input type="number" id="stock" name="stock" value={inputs.stock || ""} placeholder="stock" onChange={(e) => setInputs(({ ...inputs, [e.target.name]: e.target.value }))} required />
                </div>
                <br />
                <button> {isEdit ? "Edit" : "Add"}</button>
            </form>
        </div>
    )
}

export default AddProduct