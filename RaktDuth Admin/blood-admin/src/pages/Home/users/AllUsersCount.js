import { useCollection } from "../../../hooks/useCollection";
import { Link } from "react-router-dom/cjs/react-router-dom.min";
import "./stats.css"
export default function AllUsersCount() {
  const {count } = useCollection("users");

  const { count:registrationsCount} = useCollection("allDonars");
  const { count:campCount} = useCollection("camps");
  // const { count:registrationsCount} = useCollection("allDonars");

  return (
    <div className="stats">
      {/* {documents && documents.map((doc)=>(
          <>{doc.count}</>
        ))} */}

      <Link to="/users">
        <div className="op1 block">
          <p>Total Users</p>
          <h2>{count}</h2>
        </div>
      </Link>

      <Link to="">
        <div className="op2 block">
          <p>Total Donors</p>
          <h2>{registrationsCount}</h2>
        </div>
      </Link>

      <Link to="">
        <div className="op3 block">
          <p>Blood Requests</p>
          <h2>45</h2>
        </div>
      </Link>

      <Link to="/drives">
        <div className="op4 block">
          <p>Blood Donation Drives</p>
          <h2>{campCount}</h2>
        </div>
      </Link>
    </div>
  );
}
