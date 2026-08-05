import axios from "axios"
import TrackerBody from "./components/TrackerBody"
import TrackerNav from "./components/TrackerNav"
import { useEffect, useState } from "react"

function App() {
  const [products, setProducts] = useState([])
  const [isEdit, setIsEdit] = useState(false)
  const [editData, setEditData] = useState<any>(null)
  const [searchInput, setSearchInput] = useState('')
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(5)

  const FetchProducts = async () => {
    try {
      const res = await axios.get(`http://localhost:8000/products?page=${page}&limit=${limit}&search=${searchInput}`)
      setProducts(res.data)
    } catch (error: any) {
      if (error.response?.status === 429) {
        alert(error.response.data.detail); // "Too Many Request"
      } else {
        alert("Something went wrong.");
      }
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

  const handlePagination = (type: string) => {
    if (type == "prev") {
      if (page > 1) setPage(page - 1)
    } else if (type == "next") {
      if (page < 5) setPage(page + 1)
    }
  }



  useEffect(() => {
    FetchProducts()
  }, [searchInput, page, limit])

  return (
    <div className="main-container">
      <TrackerNav setSearchInput={setSearchInput} data={products} />
      <TrackerBody limit={limit} setlimit={setLimit} handlePagination={handlePagination} page={page} searchInput={searchInput} editData={editData} isEdit={isEdit} setIsEdit={setIsEdit} setEditData={setEditData} handleDelete={handleDelete} handleSubmit={handleSubmit} data={products} />
    </div>
  )
}

export default App
