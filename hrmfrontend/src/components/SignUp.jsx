import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

export const SignUp = () => {

    let navigate= useNavigate()

    const [employee, setEmployee] = useState({
        empName:"",
        empAddress:"",
        empSalary:"",
        empContactNumber:"",
        empEmailId:"",
        empPassword:""
    })

    const {empName, empAddress, empSalary, empContactNumber, empEmailId, empPassword} = employee;


    const onInputChange = (e)=>{
        setEmployee({...employee, [e.target.name]: e.target.value})
    }

    const onSubmit = async(e)=>{

        e.preventDefault();
        await axios.post("http://localhost:8080/employees/signup", employee)

        
        navigate('/')

    }

  return (
    <div>

        <form onSubmit={(e)=> onSubmit(e)}>

            <div>
                Employee Name<input type='text' name='empName' value={empName} onChange={(e)=> onInputChange(e)} />
            </div>

             <div>
                Employee Address<input type='text' name='empAddress' value={empAddress} onChange={(e)=> onInputChange(e)} />
            </div>

             <div>
                Employee Salary<input type='text' name='empSalary' value={empSalary} onChange={(e)=> onInputChange(e)} />
            </div>

             <div>
                Employee Contact Number<input type='text' name='empContactNumber' value={empContactNumber} onChange={(e)=> onInputChange(e)} />
            </div>

             <div>
                Employee Email<input type='email' name='empEmailId' value={empEmailId} onChange={(e)=> onInputChange(e)} />
            </div>

             <div>
                Employee Password<input type='password' name='empPassword' value={empPassword} onChange={(e)=> onInputChange(e)} />
            </div>

            <button type='submit' className='btn btn-success'>SignUp</button>

        </form>
    </div>
  )
}
