import { useEffect } from "react";
import { useSelector } from "react-redux";
import { userFetch, users_Visible } from "./redux-toolkit/userSlice";
import { useDispatch } from "react-redux";

function App() {
  const dispatch = useDispatch();
  const { users, show } = useSelector((state) => state.users);

  useEffect(() => {
    dispatch(userFetch());
  }, []);
  console.log(users);
  return (
    <div>
      <h1>Users List:</h1>
      <ul>
        {show &&
          users.slice(180).map((user) => (
            <li
              key={user.id}
              style={{ color: user.id % 2 === 0 ? "red" : "green" }}
            >
              {user.title}
            </li>
          ))}
      </ul>
      <button
        onClick={() => dispatch(users_Visible())}
        style={{ position: "fixed" }}
      >
        {show ? "Hide" : "Show"}
      </button>
    </div>
  );
}

export default App;
