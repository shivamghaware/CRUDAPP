import { useState } from "react";
import axios from "axios"
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import { useEffect } from "react";

function DashBoard() {
    const [emps, setEmps] = useState([]);
    const [emp,setEmp]=useState({id:0,name:"",address:""});

    const getData=()=>{
        axios.get("http://127.0.0.1:9999/emp").then((res)=>{
            setEmps(res.data);
        })
    }

    useEffect(()=>{
        getData();
    },[])

    const addrecord=()=>{
        var copyOfemp={"name":emp.name,"address":emp.address};
        axios.post("http://127.0.0.1:9999/emp",copyOfemp).then((res)=>{
            getData();
            setEmp({id:0,name:"",address:""});
        })
    }

    const remove=(id)=>{
        axios.delete(`http://127.0.0.1:9999/emp/${id}`).then((res)=>{
            getData();
        })
    }

    const Edit=(emp)=>{
        setEmp(emp);
    }

    const updateRecord=()=>{
        var copyOfemp={"name":emp.name,"address":emp.address};
        axios.put(`http://127.0.0.1:9999/emp/${emp.id}`,copyOfemp).then((res)=>{
            getData();
            setEmp({id:0,name:"",address:""});
        })
    }

    const onTextChange=(args)=>{
        var copyOfEmp={...emp};
        copyOfEmp[args.target.name]=args.target.value;
        setEmp(copyOfEmp);
    }

    return (<>
            <div className="container">
                <h2>Employees</h2>
                <hr />
                <label>Name</label>
                <input className="form-control" name="name" type="text" value={emp.name} onChange={onTextChange}/>
                <label>Address</label>
                <input className="form-control" name="address" type="text" value={emp.address} onChange={onTextChange}/>

                <button className="btn btn-primary" onClick={addrecord}>add Record</button>
                <span>    </span>
                <button className="btn btn-warning" onClick={updateRecord}>Update Record</button>


                
                <hr />
                <div className="table-responsive">
                    <table className="table table-bordered text-center">
                        <thead>
                            <tr>
                                <td>ID</td>
                                <td>Name</td>
                                <td>Address</td>
                                <td>Action</td>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                emps.map((emp)=>{
                                    return(
                                        <tr key={emp.id}>
                                            <td>{emp.id}</td>
                                            <td>{emp.name}</td>
                                            <td>{emp.address}</td>
                                            <td style={{justifyContent:"space-evenly",display:"flex"}}>
                                                <button className="btn btn-danger" onClick={()=>{
                                                    remove(emp.id)
                                                }}>delete</button>
                                                <button className="btn btn-warning" onClick={()=>{
                                                    Edit(emp);
                                                }}>Edit</button>
                                            </td>
                                        </tr>
                                    );
                                })
                            }
                        </tbody>
                    </table>
                </div>
            </div>
    </>);
}
export default DashBoard;