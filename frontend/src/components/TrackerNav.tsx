const TrackerNav = ({ data, setSearchInput }) => {
    return (
        <div className="trackernav-container">
            <button>Total: {data.length}</button>
            <input type="text" onChange={(e) => setSearchInput(e.target.value)} placeholder="Search by id, name or desc..." />
        </div>
    )
}

export default TrackerNav