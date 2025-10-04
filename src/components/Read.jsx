import React, { useEffect, useState } from "react";
import axios from "axios";
function Read() {

    const [data, setData] = useState([]);

    const getData = () => {
        axios.get('https://68e0bf9693207c4b47954150.mockapi.io/crud-0001')
        .then((res)=> {
            console.log(res.data);
            setData(res.data);
        })
    }


    const handleDelete = (id) => {
        axios.delete(`https://68e0bf9693207c4b47954150.mockapi.io/crud-0001/${id}`)
        .then(()=> {
            getData();
        })
    }






    useEffect(()=>{
        getData();
    }, [])


  return (
    <>
      <h1>Read Operation</h1>
      <table className="table">
        <thead>
          <tr>
            <th scope="col">id</th>
            <th scope="col">Name</th>
            <th scope="col">Email</th>
            <th scope="col"></th>
            <th scope="col"></th>
          </tr>
        </thead>
        {data.map((item,index)=> {
           return <tbody key={index}>
          <tr>
            <th scope="row">{item.id}</th>
            <td>{item.name}</td>
            <td>{item.email}</td>
            <td>
              <button className="btn btn-success">Edit</button>
            </td>
            <td>
              <button className="btn btn-danger"
                onClick={()=>handleDelete(item.id)}
              >Delete</button>
            </td>
          </tr>
        </tbody>
        }) 
        }
      </table>
    </>
  );
}

export default Read;
