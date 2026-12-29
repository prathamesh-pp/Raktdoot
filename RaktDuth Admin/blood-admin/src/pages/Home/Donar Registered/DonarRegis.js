import { useCollection } from "../../../hooks/useCollection";
import formatDistanceToNow from "date-fns/formatDistanceToNow";
import { Link } from "react-router-dom/cjs/react-router-dom.min";

export default function DonarRegis() {
    const { error, documents } = useCollection("doner_registered", null, [
        "createdAt",
        "desc",
      ]);

  return (
    <div className="host-body">
      {!documents && <div className="loading">Loading.....</div>}

      {documents && documents.length ===0 && <p className="loading">No Registerations for blood donation yet!</p>}
        
      {documents &&
        documents.map((donar) => (
          <div className="host" key={donar.uid}>

            <Link to={`/donar-registered/${donar.id}`}>
              <div className="user-name">
                <img src={donar.profileImg} alt="" />
                <h1>
                  {donar.name}
                </h1>
              </div>
              <div className="host-info">
                <ul>
                  <li>
                    <div className="organization">
                      <p>
                        <span>Age : </span> {donar.age}
                      </p>
                    </div>
                  </li>

                  <li>
                    <div className="organization">
                      <p>
                        <span>Gender : </span> {donar.gender}
                      </p>
                    </div>
                  </li>

                  <li>
                    <div className="email">
                      <p>
                        <span>Phone No : </span>
                        {donar.mobile}
                      </p>
                    </div>
                  </li>

                  <li>
                    <div className="phone">
                      <p>
                        <span>Address : </span>
                        {donar.address}
                      </p>
                    </div>
                  </li>

                 


                </ul>
              </div>
              <div className="createdAt">
                <p>
                  {formatDistanceToNow(donar.createdAt.toDate(), {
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
