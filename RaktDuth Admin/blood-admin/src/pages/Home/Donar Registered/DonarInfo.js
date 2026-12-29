import React, {useEffect, useState } from "react";
import { useParams,useHistory } from "react-router-dom";
import { useDocument } from "../../../hooks/useDocument";
import formatDistanceToNow from "date-fns/formatDistanceToNow";
import { useFirestore } from "../../../hooks/useFirestore";


export default function DonarInfo() {
    const { drid } = useParams();

    const {updateDocument,response} = useFirestore('users');
    const {addDocument} = useFirestore("allDonars")
    const {deleteDocument} = useFirestore("doner_registered")


    const history = useHistory();


  const { document, error } = useDocument("doner_registered", drid);
  const { document:userDocument } = useDocument("users", document?.uid);
  const [donationScore, setDonationScore] = useState(0);
  const [donationCount, setDonationCount] = useState(0);
  useEffect(() => {
    if (userDocument) {
      // Set initial donation score and count from userDocument
      setDonationScore(userDocument.donation_score || 0);
      setDonationCount(userDocument.donation_count || 0);
    }
  }, [userDocument]); // Update state when userDocument changes

  if (!document) {
    return <div className="loading">Loading.....</div>;
  }

  if (!document || document.length === 0) {
    return <div className="loading">NO Drives</div>;
  }

  const createdAtDate = document.createdAt?.toDate(); // Convert createdAt to Date object
  
  const handleSubmit = async () => {
    // Increment donation count and update donation score
    const newDonationCount = donationCount + 1;
    const newDonationScore = donationScore + 10;

    setDonationCount(newDonationCount);
    setDonationScore(newDonationScore);

    // Update Firestore document with new donation score
    
    await updateDocument(document.uid, { donation_score: newDonationScore,donation_count:newDonationCount });
    
    
    await addDocument(document);

    await deleteDocument(drid)

    history.push('/donar-registered')

  
  };

  return (
    
  <div className="host-body">


      <div className="host" key={document.id}>
        <div className="user-name">
          <img src={document.profileImg} alt="" />

          <h1>
            {document.name}
          </h1>
          <button className="btn" style={{marginLeft:"auto"}}  onClick={handleSubmit}>done</button>

        </div>

        <div className="host-info">
          <ul>
            <li>
              <div className="organization">
                <p>
                  <span>Age : </span> {document.age}
                </p>
              </div>
            </li>
            <li>
              <div className="city">
                <p>
                  <span>Gender : </span>
                  {document.gender}
                </p>
              </div>
            </li>
            <li>
              <div className="email">
                <p>
                  <span>Phone No : </span>
                  {document.mobile}
                </p>
              </div>
            </li>

            <li>
            <div className="phone">
              <p>
                <span>Email : </span>
                {document.email}
              </p>
            </div>
            </li>
            <li>
              <div className="state">
                <p>
                  <span>Address : </span>
                  {document.address}
                </p>
              </div>
            </li>

            <li>
              <div className="state">
                <p>
                  <span>State : </span>
                  {document.state}
                </p>
              </div>
            </li>



            <li>
              <div className="comment">
                <p>
                  <span>District : </span>
                  {document.district}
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
