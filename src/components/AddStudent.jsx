import React, { useEffect, useState } from 'react'


const AddStudent = ({register, editingStudent, editing, changeinfo}) => {
            const [firstName, setfirstName] = useState('')
            const [lastName, setlastName] = useState('')
            const [email, setemail] = useState('')
            const [age, setage] = useState(0)
            const [profileImg, setprofileImg] = useState('')
             const [allStudents, setallStudents] = useState([])


useEffect(() => {
    if (editing) {
        setfirstName(editingStudent.firstName || "");
        setlastName(editingStudent.lastName || "");
        setemail(editingStudent.email || "");
        setage(editingStudent.age || "");
        setprofileImg(editingStudent.profileImg || "");
    }
}, [editingStudent, editing]);

let student = {
    firstName, lastName, email, age, profileImg
}






  


  return (
   

<div>
            <input type="text" placeholder="First Name" onChange={(e)=>setfirstName(e.target.value)} value={firstName}/>
            <input type="text" placeholder="Last Name" onChange={(e)=>setlastName(e.target.value)} value={lastName}/>
            <input type="text" placeholder="Email" onChange={(e)=>setemail(e.target.value)} value={email}/>
            <input type="text" placeholder="Age" onChange={(e)=>setage(e.target.value)} value={age}/>
            <input type="text" placeholder="Profile Image" onChange={(e)=>setprofileImg(e.target.value)} value={profileImg}/>
            {editing ? <button onClick={()=>changeinfo(student)}>Edit Student</button> : <button onClick={()=>register(student)}>Register Student</button>}
            {/* <button onClick={()=>register(student)}>Register Student</button> */}
       
    </div>
  )
}

export default AddStudent