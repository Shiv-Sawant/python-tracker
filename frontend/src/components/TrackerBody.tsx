import AddProduct from "./AddProduct"
import TrackerAbout from "./TrackerAbout"
import TrackerProducts from "./TrackerProducts"

const TrackerBody = ({ data, handleSubmit, handleDelete, setIsEdit, setEditData, isEdit, editData, searchInput }) => {



    return (
        <div className="trackerbody-container">
            <AddProduct setEditData={setEditData} isEdit={isEdit} handleSubmit={handleSubmit} editData={editData} />
            <TrackerAbout />
            <TrackerProducts searchInput={searchInput} setIsEdit={setIsEdit} setEditData={setEditData} handleDelete={handleDelete} data={data} />
        </div>
    )
}

export default TrackerBody