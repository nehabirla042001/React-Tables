import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
export const Table = (onEdit) => {
const navigate=useNavigate();
  function Delete(e,id){
    //  tableRows.forEach(element =>  element.id !== id);
      //  console.log("The Table Row",tableRows);
    console.log(e);
    console.log("fun",id);
    let index = tabledata
            .map(function (e) {
                return e.id;
            })
            .indexOf(id);
            tabledata.splice(index, 1);
            localStorage.setItem("localList",JSON.stringify(tabledata));
            console.log(tabledata);
    // tableRows.forEach(element =>  element.id !== id);
    // console.log(e.target.value);
   }
  const [editval,seteditval]=useState();
const [tableData,settableData]=useState([]);
useEffect(()=>{
   const storeData=JSON.parse(localStorage.getItem('localList'));
   settableData(storeData);
},[]);

const handleDelete =(id) =>{
  console.log("id",id);
  const updatedData=tableData.filter((item)=>item.id!==id);
  settableData(updatedData);
  localStorage.setItem('localList',JSON.stringify(updatedData));
};

const handleEdit =(info)=>{
  // console.log(id); 
  // seteditval(id);
  // console.log("edit",editval)
  //navigate='/layout';
  setEditData(info);
  navigate('/form');
}
const tabledata=JSON.parse(localStorage.getItem("localList"));
console.log("table data",tabledata);
  return (
    <>
    <div >
      {/* <input type="date" max={getCurrent()}></input> */}
    <button className="px-5 py-2 rounded-lg mb-2 bg-violet-800 text-white">Edit</button>
    <table class="table table-dark table-striped-columns">
       <thead>
         <tr>
            <th>Name</th>
            <th>Email</th>
            <th>DOB</th>
            <th>Date</th>
            <th>Gender</th>
            <th>Action</th>
         </tr>
       </thead>
    {/* <tbody>{tableRows}</tbody> */}
    <tbody>{ tabledata.map((info) => {
    return (
        <tr >
            <td>{info.name}</td>
            <td>{info.email}</td>
            <td>{info.dobval || info.age}</td>
            <td>{info.dates}</td>
            <td>{info.gender}</td>
            <td>
          <button className='rounded-xl bg-red-500 px-2 py-1' onClick={(e)=>handleDelete(info.id)}>Delete</button> 
          <button className='rounded-xl bg-yellow-500 px-2 py-1 ms-2'onClick={(e)=>handleEdit(info)}>Edit</button>
            </td>
        </tr>
    );
    })}</tbody>
    </table>
    </div>
    </>
  )
}
