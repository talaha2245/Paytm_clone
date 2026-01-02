import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();
  const [users, setusers] = useState([
    { id: 1, name: "Ayaan Khan", email: "ayaan@gmail.com" },
    { id: 2, name: "Sneha Patel", email: "sneha@gmail.com" },
    { id: 3, name: "Rahul Verma", email: "rahul@gmail.com" },
    { id: 4, name: "Zoya Ali", email: "zoya@gmail.com" },
  ]);
  const [currentUser, setcurrentuser] = useState({
    name: "Mohammed Talaha",
    email: "talaha@example.com",
  });

  const [balance,setbalance ] = useState(100)

  const HandleSendmoney = (id)=>{
    console.log(id)
    navigate("/sendmoney",{
      state:{
        username:id
      }
    })
  }
  useEffect(()=>{
     async function Balance(){
      const response = await axios({
        withCredentials: true,
        url:"http://localhost:3000/api/v1/account/balance",
        method:"GET"
      })
      setbalance(response.data.balance)
     }
    Balance()
  },[])

  const [serachinput, setsearchinput] = useState("");
  // dummy data
  const Handlelogout = () => {
    async function logout() {
      const data = await axios({
        withCredentials: true,
        url: "http://localhost:3000/api/v1/user/logout",
        method: "POST",
      });
      alert(data.data.msg);
      navigate("/login");
    }
    logout();
  };
  useEffect(() => {
    const Fetchusers = async () => {
      const reponse = await axios({
        withCredentials: true,
        url: "http://localhost:3000/api/v1/user/current",
        method: "GET",
      });
      // console.log(reponse.data.data)
      const data = reponse.data.data;
      setcurrentuser({
        name: data.firstname + data.lastname,
        email: data.username,
      });
    };
    Fetchusers();
  }, []);

  useEffect(() => {
    const Fetchusers = async () => {
      console.log("request sent to the server ");
      const response = await axios({
        withCredentials: true,
        url: `http://localhost:3000/api/v1/user/bulk?name=${serachinput}`,
      });
      console.log(response.data.data);
      const data = response.data.data;
      let ans = [];
      data.map((res) => {
        let temp = {
          id: res._id,
          name: res.firstname + res.lastname,
          email: res.username,
        };
        ans.push(temp);
        // setusers(ans)
      });
      setusers(ans);
      // console.log("the ans is", ans);
    };
    Fetchusers();
  }, [serachinput]);

  return (
    <div className="min-h-screen bg-gray-200">
      {/* Top Bar */}
      <div className="h-20 bg-white shadow flex items-center  justify-between px-6">
        {/* User Info (Top Left) */}
        <div>
          <p className="font-semibold">{currentUser.name}</p>
          <p className="text-sm text-gray-500">{currentUser.email}</p>
        </div>
        <div>
          <button
            onClick={Handlelogout}
            className="bg-green-300 rounded-lg border p-2 font-bold text-xl"
          >
            Logout
          </button>
        </div>
      </div>

      {/* input box for users */}
      <div className="mt-10 px-6">
        <div className="flex items-center bg-zinc-900 rounded-full h-12 px-4 shadow-md border border-zinc-800">
          {/* Search Icon */}
          <svg
            className="w-5 h-5 text-zinc-400"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"
            />
          </svg>

          {/* Input */}
          <input
            onChange={(e) => {
              setsearchinput(e.target.value);
            }}
            type="text"
            placeholder="Search users..."
            className="bg-transparent outline-none w-full px-3 text-sm text-white placeholder-zinc-500"
          />

          {/* Search Button */}
          <button
            className="ml-2 px-4 py-1.5 text-sm font-medium rounded-full 
                 bg-white text-black hover:bg-zinc-200 transition"
          >
            Search
          </button>
        </div>
      </div>


      <center>
        <div className="mt-10 font-bold text-2xl">
        <h1>The account balance : {balance}</h1>
        </div>
      </center>

      {/* Users List */}
      <div className="p-6">
        <h2 className="text-xl font-bold mb-4">All Users</h2>

        <div className="bg-white rounded-lg shadow divide-y">
          {users.map((user) => (
            <div key={user.id} className="p-4 flex flex-col ">
              <span className="font-medium">{user.name}</span>
              <span className="text-sm text-gray-500">{user.email}</span>

              <button
                onClick={()=>{
                  HandleSendmoney(user.email)
                }}
                className="
          mt-3
          w-fit
          px-4 py-2
          bg-green-600
          text-white
          text-sm
          font-semibold
          rounded-lg
          shadow
          hover:bg-green-700
          active:scale-95
          transition
          ml-auto
          self-center
        "
              >
                Send Money
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
