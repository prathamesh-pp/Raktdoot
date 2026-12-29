import React from 'react';
import { useParams } from 'react-router-dom';
import { useDocument } from '../../hooks/useDocument';
import formatDistanceToNow from 'date-fns/formatDistanceToNow';
import "./Blogs.css"
import { useFirestore } from "../../hooks/useFirestore";
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";




export default function CommunityBlogsDetails() {
    const {deleteDocument} = useFirestore('communityPosts');

    const { cid } = useParams();

    const { document, error } = useDocument("communityPosts", cid);
    const history = useHistory();

    if (!document) {
        return <div className='loading'>Loading.....</div>;
      }
    
      if (!document || document.length === 0) {
        return <div className='loading'>Blog not found</div>;
      }

      const createdAtDate = document.createdAt?.toDate(); // Convert createdAt to Date object

      const handleRemoveFromComm = async() =>{

        await deleteDocument(document.id)

        history.push("/community-blogs")
      }
  return (
    <div className="blog-body">

      <div className='operations'>

        <ul className='options'>
        <li className='remove'><button className='btn1' onClick={handleRemoveFromComm}>Remove From Community</button></li>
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
