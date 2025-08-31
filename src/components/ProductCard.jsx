const ProductCard = ({name}) =>{
    return(
        <>
            <div className="col-md-3 mb-2">
                <div className="card">
                    <img src="thumbnail.jpeg" height="200px" className="card-img-top" alt=""/>
                    <div className="card-body text-center">
                        <h5 className="card-title text-center">{name}</h5>
                        <p className="mb-0 pb-0">Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>
                        <div class="align-items-center gap-1 mb-2 text-center">
                            <span class="text-warning fs-4">★</span>
                            <span class="text-warning fs-4">★</span>
                            <span class="text-warning fs-4">★</span>
                            <span class="text-warning fs-4">★</span>
                            <span class="text-warning fs-4">★</span>
                        </div>
                        <button className="btn btn-sm btn-success text-center">Order Now</button>
                    </div>
                    
                </div>
            </div>
        </>
    )
}


export default ProductCard