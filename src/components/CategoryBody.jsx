const CategoryBody = ({title}) => {
    return(
        <>
            <div className="col-md-3">
                <div className="card">
                    <div className="card-body">
                        <img width="100%" src="thumbnail.jpeg" alt="" />
                        <h4 className="mb-0 mt-0 text-center">{title}</h4>
                    </div>
                </div>
            </div>
        </>
    )
}

export default CategoryBody;