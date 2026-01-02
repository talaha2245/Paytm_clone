import React, { useState } from "react";
import { useActionData, useLocation,useNavigate } from "react-router-dom";
import axios from "axios";

const Sendmoney = () => {
  const navigate = useNavigate()
  const {state} = useLocation();
  const [Recivername , setRecivername] = useState(state?.username)
  const [Amount,setAmount] = useState()
  const HandleSendMoney = async ()=>{
    const response = await axios(
      {
        withCredentials: true,
        url:"http://localhost:3000/api/v1/account/transfer",
        method:"POST",
        data:{
          reciversUsername:Recivername,
          amount:Amount
        }
      }
    )
    console.log(response.data.bool)    
    if(response.data.bool == 1){
      alert("sucessfully sent funds")
      navigate("/dashboard")

    }
    else{
      alert("failed Transctaion ")
      navigate("/dashboard")
    }
  }
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      {/* Card */}
      <div className="w-full max-w-sm bg-white rounded-xl shadow-lg p-6">
        {/* Title */}
        <h2 className="text-xl font-semibold text-center mb-6">
          Send Money
        </h2>

        {/* Dummy Username */}
        <div className="mb-4">
          <label className="text-sm text-gray-500">To</label>
          <div className="mt-1 px-4 py-2 bg-gray-100 rounded-lg text-gray-700">
            {Recivername}
          </div>
        </div>

        {/* Amount Input */}
        <div className="mb-6">
          <label className="text-sm text-gray-500">Amount</label>
          <input
            onChange={(e)=>{
              setAmount(e.target.value)
            }}
            type="number"
            placeholder="Enter amount"
            className="mt-1 w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
          />
        </div>

        {/* Send Button */}
        <button
          onClick={HandleSendMoney}
          className="w-full bg-green-500 text-white py-2 rounded-lg font-semibold hover:bg-green-600 transition"
        >
          Send Money
        </button>
      </div>
    </div>
  );
};

export default Sendmoney;
