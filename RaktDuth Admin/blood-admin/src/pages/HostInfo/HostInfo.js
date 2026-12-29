import "./HostInfo.css";
import { useCollection } from "../../hooks/useCollection";
import formatDistanceToNow from "date-fns/formatDistanceToNow";
import { Link } from "react-router-dom/cjs/react-router-dom.min";

export default function HostInfo() {
  
  const { error, documents } = useCollection("drives", null, [
    "createdAt",
    "desc",
  ]);

  return (
    <div className="host-body">
      {!documents && <div className="loading">Loading.....</div>}

      {documents &&
        documents.map((drive) => (
          <div className="host" key={drive.uid}>
            <Link to={`/hostdrives/${drive.id}`}>
              <div className="user-name">
                <img src={drive.profileImg} alt="" />
                <h1>
                  {drive.Fname} {drive.Lname}
                </h1>
              </div>

              <div className="host-info">
                <ul>
                  <li>
                    <div className="organization">
                      <p>
                        <span>Organization : </span> {drive.Organization}
                      </p>
                    </div>
                  </li>

                  <li>
                    <div className="email">
                      <p>
                        <span>Email : </span>
                        {drive.email}
                      </p>
                    </div>
                  </li>

                  <li>
                    <div className="phone">
                      <p>
                        <span>Phone No : </span>
                        {drive.Phone}
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="createdAt">
                <p>
                  {formatDistanceToNow(drive.createdAt.toDate(), {
                    addSuffix: true,
                  })}
                </p>
              </div>
            </Link>
          </div>
        ))}
    </div>
  );
}
