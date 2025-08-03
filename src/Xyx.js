import React, { useEffect, useState, useRef } from "react";
import { InputText } from "./InputText";
import { useNavigate } from "react-router-dom";
import { v4 as uuid } from "uuid";
import { Table } from "./Table";

export const Xyx = ({ onSubmit, editData }) => {
  let dataList=JSON.parse(localStorage.getItem("localList"))||[];
  const navigate = useNavigate();
  const initialdata = {
    id: "",
    name: "",
    email: "",
    address: "",
    dob: "",
    dates: "",
    gender: "",
    image: "",
    age: "",
    // isdob: false,
    dobval: "",
  };
  const [fromval, setVal] = useState(initialdata);
  const [selectedValue, setSelectedValue] = useState('');
  const [tableData, setTableData] = useState(dataList);
  const [editData, setEditData] = useState(null);

  useEffect(() => {
    const storeData = JSON.parse(localStorage.getItem('localList')) || [];
    setTableData(storeData);
  }, []);

  const handleRadioChange = (event) => {
    setSelectedValue(event.target.value);
  };

  

  const Onchange = (e) => {
    const { name, value } = e.target;
    console.log("name", name);
    console.log("val", value);
    setVal({
      ...fromval,
      [name]: value,
    });
   
    // if (value == "dob") {
    //   console.log("if");
    //   setVal({
    //     ...fromval,
    //     isdob: true,
    //     // isdob: fromval.isdob,
    //   });
    //   // setIsShow(true)
    //   //  fromval.isdob=true;
    // } else {
    //   console.log("else");
    //   // setIsShow(false)
    //   setVal({
    //     ...fromval,
    //     isdob: false,
    //     //  isdob: fromval.isdob,
    //     [name]: value,
    //   });
    // }
    
  };

  

  function uidfun() {
    let guid = uuid();
    let ans = String(guid);
    return ans;
  }
  // console.log("form id", fromval.id);

  function submit(e) {
    e.preventDefault();
   
  //  dataList = [...dataList, {...fromval,id:uidfun() }];
    // console.log("DataList", dataList);

    // let updatedDataList;

    // if (fromval.id) {
    //   updatedDataList = dataList.map((item) =>
    //     item.id === fromval.id ? fromval : item
    //   );
    // } else {
    //   const newItem = { ...fromval, id: uidfun() };
    //   updatedDataList = [...dataList, newItem];
    // }
   
    //  localStorage.setItem("localList", JSON.stringify(dataList));
  
    const formData = editData ? fromval : { ...fromval, id: uidfun() };
    let updatedDataList;

    if (editData) {
      updatedDataList = tableData.map((item) =>
        item.id === formData.id ? formData : item
      );
    } else {
      updatedDataList = [...tableData, formData];
    }

    setTableData(updatedDataList);
    localStorage.setItem('localList', JSON.stringify(updatedDataList));
     navigate('/layout')
  
    //setSelectedValue('');
    setVal(initialdata);
  }

 
  const handleEdit = (info) => {
    setEditData(info);
    setVal(info);
    setSelectedValue(info.dobval ? 'dob' : 'age');
  };

  return (
    <>
      <div className="bg-slate-200 rounded-lg xyxForm px-3">
        <h1 className="text-center">Form</h1>
        <form onSubmit={submit}>
          <div class="row row-cols-lg-3 row-cols-md-2 row-cols-sm-1">
            <div class="col">
              <label className="text-black">Name:</label>
              <InputText
                // className="w-50"
                type="text"
                name="name"
                value={fromval.name}
                onChange={Onchange}
                placeholder="Enter your name"
              />
            </div>
            <div class="col">
              <label className="text-black">Email:</label>
              <InputText
                className="w-50"
                type="mail"
                value={fromval.email}
                name="email"
                placeholder="Enter your Email"
                onChange={Onchange}
              />
            </div>
            <div class="col">
              <label className="text-black">Address:</label>
              <InputText
                className="w-50"
                type="text"
                value={fromval.address}
                name="address"
                placeholder="Enter Address" 
                onChange={Onchange}
              />
            </div>
          </div>
          <div class="row mt-5">
            <div class="col">
              <span className="font-bold">DOB Choice:</span>
              <br></br>
              <div className="flex">
                <label className="text-black">DOB</label>
                <InputText
                  className="mt-3"
                  type="radio"
                  value={"dob"}
                  name="dob"
                   checked={selectedValue === 'dob'}
                   onChange={handleRadioChange}
                  // onChange={Onchange}
                />
                <label className="text-black">Age</label>
                <InputText
                  className="mt-3"
                  type="radio"
                  value={"age"}
                  name="dob"
                  checked={selectedValue === 'age'}
                  onChange={handleRadioChange}
                />
                <div>
                {selectedValue === 'dob' && (
                     <InputText
                       type="date"
                       className="mt-3 w-40"
                       value={fromval.dobval}
                       name="dobval" 
                       onChange={Onchange}
                     />
                   )}
                  {selectedValue === 'age' && (
                     <InputText
                       type="number"
                       className="mt-3 w-50"
                       value={fromval.age} 
                       name="age"
                       onChange={Onchange}
                     />
                   )}
                </div>
              </div>
            </div>
            <div class="col">
              <label className="text-black mt-3">Date</label>
              <InputText
                className="w-50"
                type="date"
                value={fromval.dates}
                name="dates"
                onChange={Onchange}
              />
            </div>
            <div class="col">
              <label className="text-black mt-3">Upload Image</label>
              <InputText
                className="w-50"
                type="File"
                value={fromval.image}
                name="image"
                onChange={Onchange}
              />
            </div>
            </div>
            <div class="row ">
            <div class="col">
              <label className="text-black mt-3">Gender</label>
              <select id="gender" name="gender" value={fromval.gender} onChange={Onchange}>
                <option></option>
                   <option value="male" >Male</option>
                   <option value="female">Female</option>
                   <option value="other">Other</option>
                      </select>
              </div>
            </div>
          
          <button
            type="submit"
            className="bg-purple-800 px-5 py-2 rounded-xl text-white mt-5 text"
          >
            Submit
          </button>
        </form>
      </div>
    </>
  );
};
