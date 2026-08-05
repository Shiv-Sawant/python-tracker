const TrackerProducts = ({ setlimit,limit, handlePagination, page, data, handleDelete, setIsEdit, setEditData, searchInput }) => {
    return (
        <div className="trackerproducts-container">
            <p style={{ display: 'flex', gap: '1rem' }}>
                <h1>Products</h1>
                <button onClick={() => handlePagination('prev')}>prev  </button>{page}
                <button onClick={() => handlePagination('next')}>next</button>
                <input type="number" placeholder="page limit" value={limit} onChange={(e) => {
                    let limit: any = e.target.value
                    let applylimit = limit > 0
                    if (applylimit) {
                        setlimit(limit)
                    }

                }} defaultValue={5} />
            </p>
            {
                data?.data?.length > 0 ?
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>NAME</th>
                                <th>category</th>
                                <th>PRICE</th>
                                <th>STOCK</th>
                                <th>ACTIONS</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                data && data.data.map((v: any) => {
                                    return (
                                        <tr key={v.id}>
                                            <td>{v.id}</td>
                                            <td>{v.name}</td>
                                            <td>{v.category}</td>
                                            <td>{v.price}</td>
                                            <td>{v.stock}</td>
                                            <td>
                                                <button onClick={() => { setIsEdit(true), setEditData(v) }}>Edit</button>
                                                <button onClick={() => handleDelete(v.id)}>Delete</button>
                                            </td>
                                        </tr>
                                    )
                                })
                            }

                        </tbody>
                    </table>
                    : <div style={{ height: "100%", display: 'flex', alignItems: 'center', justifyContent: 'center' }}><h2>No Data</h2></div>
            }

        </div>
    )
}

export default TrackerProducts