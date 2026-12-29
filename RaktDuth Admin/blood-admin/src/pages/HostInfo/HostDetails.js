import React from "react";
import { useParams,useHistory } from "react-router-dom";
import { useDocument } from "../../hooks/useDocument";
import formatDistanceToNow from "date-fns/formatDistanceToNow";
import { useFirestore } from "../../hooks/useFirestore";

import "./HostInfo.css";

export default function HostDetails() {

  const {addDocument} = useFirestore("camps")
  const {deleteDocument} = useFirestore("drives")

  const history = useHistory();



  const { id } = useParams();

  const { document, error } = useDocument("drives", id);

  if (!document) {
    return <div className="loading">Loading.....</div>;
  }

  if (!document || document.length === 0) {
    return <div className="loading">NO Drives</div>;
  }

  const createdAtDate = document.createdAt?.toDate(); // Convert createdAt to Date object

  const handleSubmit = async () =>{

    await addDocument(document);

    await deleteDocument(document.id)

    history.push("/hostdrives")

  }
  return (
    <div className="host-body">
      <div className="host" key={document.id}>
        <div className="user-name">
          <img src={document.profileImg} alt="" />

          <h1>
            {document.Fname} {document.Lname}
          </h1>
          <button onClick={handleSubmit} style={{marginLeft:"auto"}} className="btn">host</button>
        </div>

        <div className="host-info">
          <ul>
            <li>
              <div className="organization">
                <p>
                  <span>Organization : </span> {document.Organization}
                </p>
              </div>
            </li>
            <li>
              <div className="city">
                <p>
                  <span>City : </span>
                  {document.City}
                </p>
              </div>
            </li>
            <li>
              <div className="email">
                <p>
                  <span>Email : </span>
                  {document.email}
                </p>
              </div>
            </li>

            <li>
            <div className="phone">
              <p>
                <span>Phone No : </span>
                {document.Phone}
              </p>
            </div>
            </li>
            <li>
              <div className="state">
                <p>
                  <span>State : </span>
                  {document.State.label}
                </p>
              </div>
            </li>
            <li>
              <div className="comment">
                <p>
                  <span>Comment : </span>
                  {document.comment}
                </p>
              </div>
            </li>
          </ul>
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
  );
}
