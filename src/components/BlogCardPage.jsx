export const BlogCardPage = () => {
    return (
        <>
        <div className="col-md-4 mb-2">
                    <div className="card">
                        <img src="thumbnail.jpeg" height="200px" className="card-img-top" alt=""/>
                        <div className="card-body text-center">
                            <h5 className="card-title text-center">{name}</h5>
                            <p className="mb-0 pb-0">Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>
                            <button className="btn btn-sm btn-success text-center">Learn More..</button>
                        </div>
                        
                    </div>
                </div>
        </>
    )
}