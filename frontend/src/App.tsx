import axios from "axios"
import TrackerBody from "./components/TrackerBody"
import TrackerNav from "./components/TrackerNav"
import { useEffect, useState } from "react"

function App() {
  const [products, setProducts] = useState([])
  const [isEdit, setIsEdit] = useState(false)
  const [editData, setEditData] = useState<any>(null)
  const [searchInput, setSearchInput] = useState('')

  const FetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:8000/products")
      setProducts(res.data)
    } catch (error) {
      console.log(error)
      alert('fetch products failing')
    }
  }

  const handleSubmit = async (inputs) => {
    try {
      let res;
      if (isEdit) {
        res = await axios.put(`http://localhost:8000/products/${editData.id}`, inputs)
        setIsEdit(false)
      } else {
        res = await axios.post('http://localhost:8000/products', inputs)
      }
      alert(res.data)
      FetchProducts()
    } catch (error) {
      console.log(error)
      alert('add product failing')
    }
  }

  const handleDelete = async (id) => {
    try {
      const res = await axios.delete(`http://localhost:8000/products/${id}`)
      alert(res.data)
      FetchProducts()
    } catch (error) {
      console.log(error)
      alert('delete product faiing')
    }
  }


  useEffect(() => {
    FetchProducts()
  }, [])

  return (
    <div className="main-container">
      <TrackerNav setSearchInput={setSearchInput} data={products} />
      <TrackerBody searchInput={searchInput} editData={editData} isEdit={isEdit} setIsEdit={setIsEdit} setEditData={setEditData} handleDelete={handleDelete} handleSubmit={handleSubmit} data={products} />
    </div>
  )
}

export default App
