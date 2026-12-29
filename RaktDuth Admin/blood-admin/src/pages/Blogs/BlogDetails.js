import React from 'react';
import { useParams } from 'react-router-dom';
import { useDocument } from '../../hooks/useDocument';
import formatDistanceToNow from 'date-fns/formatDistanceToNow';
import { useFirestore } from "../../hooks/useFirestore";
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";


import "./Blogs.css"

export default function BlogDetails() {
    const { bid } = useParams();
    const {addDocument,response} = useFirestore('communityPosts');
    const {deleteDocument} = useFirestore('AllBlogs');
    const history = useHistory();


    const { document, error } = useDocument("AllBlogs", bid);

    if (!document) {
        return <div className='loading'>Loading.....</div>;
      }
    
      if (!document || document.length === 0) {
        return <div className='loading'>Blog not found</div>;
      }

      const createdAtDate = document.createdAt?.toDate(); // Convert createdAt to Date object

      const handleAddToCommunity = async() =>{
        
          await addDocument(document)
          await deleteDocument(document.id)

          history.push("/blogs")

      }
      
      const handleDeleteBlog = async() =>{
        
        await deleteDocument(document.id)

        history.push("/blogs")

    }



  return (
    <div className="blog-body">

      <div className='operations'>

        <ul className='options'>
        <li className='add'><button className='btn1' onClick={handleAddToCommunity}>Add To Community</button></li>
        <li className='delete'><button className='btn1' onClick={handleDeleteBlog}>Delete</button></li>
        </ul>
      </div>

      <div className="blog" key={document.title}>
        

        
        <div className="title">
          <h1>{document.title}</h1>
        </div>

        

         <div className='blog-image'>
                <img src={document.thumbnailUrl} alt="" />
        </div>

        <div className="blog-date">
          <p>Date: {document.date}</p>
        </div>

        <div className="body">
          <article>{document.body}</article>
        </div>

        <div className="createdAt">
          {createdAtDate && (
            <p>
              {formatDistanceToNow(createdAtDate, {
                addSuffix: true,
              })}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
