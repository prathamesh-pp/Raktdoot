import React, { useState } from 'react';
import { useCollection } from '../../hooks/useCollection';  
import { useFirestore } from '../../hooks/useFirestore';    
import "./Availability.css";  
export default function Availability() {
  const { documents: bloodData, error } = useCollection('bloodAvailability'); 
  const { addDocument, updateDocument } = useFirestore('bloodAvailability'); 
  
  const [editData, setEditData] = useState({});

  const handleChange = (bloodType, event) => {
    setEditData({ ...editData, [bloodType]: event.target.value });
  };

  // Update blood quantity and lastUpdated
  const handleUpdate = async (bloodType, docId) => {
    const newQuantity = editData[bloodType];
    if (newQuantity !== undefined) {
      await updateDocument(docId, {
        quantity: Number(newQuantity),  
        lastUpdated: new Date(),        
      });
      alert('Blood quantity and last updated time updated successfully!');
    } else {
      alert('Please enter a valid quantity.');
    }
  };

  const formatDate = (timestamp) => {
    if (timestamp && timestamp.seconds) {
      const date = new Date(timestamp.seconds * 1000); 
      return date.toLocaleString(); 
    }
    return 'N/A'; 
  };

  console.log('Error:', error);

  return (
    <div className='camp-table'>  
      <h3 className="camp-heading">Blood Availability</h3>
      
      {error && <p>Error: {error}</p>}
      {bloodData && bloodData.length > 0 ? (
        <table className="camp-data-table">  
          <thead>
            <tr className="camp-title-row"> 
              <th>Blood Type</th>
              <th>Available Quantity</th>
              <th>Update Quantity</th>
              <th>Action</th>
              <th>Last Updated</th>  
            </tr>
          </thead>
          <tbody>
            {bloodData.map((blood) => (
              <tr key={blood.id} className="camp-rows">  
                <td>{blood.bloodType}</td>
                <td>{blood.quantity}</td>
                <td>
                  <input
                    type="number"
                    value={editData[blood.bloodType] || blood.quantity}
                    onChange={(e) => handleChange(blood.bloodType, e)}
                  />
                </td>
                <td>
                  <button onClick={() => handleUpdate(blood.bloodType, blood.id)}>
                    Update
                  </button>
                </td>
                <td>{formatDate(blood.lastUpdated)}</td>  
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No blood availability data found.</p>
      )}
    </div>
  );
}
