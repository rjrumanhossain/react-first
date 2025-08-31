import ProductCard from "./ProductCard"

const Products = ({title}) => {
    return(
        <>
        <div className="container">
            <div className="row mt-2">
                <div className="col-md-12 text-center">
                    <h2>{title}</h2>
                </div>
                <ProductCard name="S24 Ultra"/>
                <ProductCard name="AirX Pro"/>
                <ProductCard name="NeoPad 10"/>
                <ProductCard name="X-Drive"/>
                <ProductCard name="LiteBook 5"/>
                <ProductCard name="ZoomCam"/>
                <ProductCard name="PowerFit"/>
                <ProductCard name="GlowPhone"/>

            </div>
        </div>
        
        </>
    )
}


export default Products