import { BlogCardPage } from "./BlogCardPage"

const BlogPage = () => {
    return (
        <>
        
         <div className="container">
            <div className="row mt-2">
                <div className="col-md-12 text-center">
                    <h2>Our Blogs</h2>
                </div>
                <BlogCardPage/>
                <BlogCardPage/>
                <BlogCardPage/>


            </div>
            
        </div>
        
        </>
    )
}


export default BlogPage