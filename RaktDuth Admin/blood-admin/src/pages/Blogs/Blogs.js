import "./Blogs.css"
import { useCollection } from "../../hooks/useCollection";
import formatDistanceToNow from "date-fns/formatDistanceToNow";
import { Link } from "react-router-dom/cjs/react-router-dom.min";


export default function Blogs() {

  const { error, documents } = useCollection("AllBlogs", null, [
    "createdAt",
    "desc",
  ]);


  return (
    <div className="blog-body">

      <p className="community-blogs">
        <Link to="/community-blogs">Click to see all community blogs</Link></p>


      {!documents && <div className="loading">Loading.....</div>}
      {documents && documents.length===0 && <div className="loading">No Blogs</div>}

      {documents &&
        documents.map((blog) => (
          
          <div className="blog" key={blog.id}>
            
            <Link to={`/blog/${blog.id}`}>

              
            <div className="title">
              <h1>{blog.title} </h1>
            </div>

            <div className="blog-date">
              <p> Date: {blog.date}</p>
            </div>

            <div className="blog-body">
            <article>{blog.body.substring(0,500)}<span>......Readmore</span></article>
            </div>

            <div className="createdAt">
              <p>
                {formatDistanceToNow(blog.createdAt.toDate(), {
                  addSuffix: true,
                })}
              </p>
            </div>
            </Link>
          </div>
          
        ))}

    </div>
  )
}
