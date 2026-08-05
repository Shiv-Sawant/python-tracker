import AddProduct from "./AddProduct"
import TrackerAbout from "./TrackerAbout"
import TrackerProducts from "./TrackerProducts"

const TrackerBody = ({limit,setlimit,handlePagination, page,data, handleSubmit, handleDelete, setIsEdit, setEditData, isEdit, editData, searchInput }) => {



    return (
        <div className="trackerbody-container">
            <AddProduct setEditData={setEditData} isEdit={isEdit} handleSubmit={handleSubmit} editData={editData} />
            <TrackerAbout />
            <TrackerProducts limit={limit} setlimit={setlimit} handlePagination={handlePagination} page={page} searchInput={searchInput} setIsEdit={setIsEdit} setEditData={setEditData} handleDelete={handleDelete} data={data} />
        </div>
    )
}

export default TrackerBody