import CategoryBody from "./CategoryBody"

const HomeCategory =() => {
    return (
        <>
        <div className="container">
            <div className="row mt-2">
                <div className="col-md-12 text-center">
                    <h2>Categories</h2>
                </div>
                <CategoryBody title ="I-phone"/>
                <CategoryBody title ="Sumsung"/>
                <CategoryBody title ="Vivo"/>
                <CategoryBody title ="Symphone"/>

            </div>
            
        </div>
    
        </>
    )
}


export default HomeCategory