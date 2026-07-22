import React from 'react'

const DisplayStudent = ({allStudents, delet, edit}) => {
  return (
       <div>
        {allStudents.map((student, index)=>(
            <div key={index}>
                <h1>{student.firstName+' '+student.lastName}</h1>
                <img src={student.profileImg} alt="profile Image" width={100} height={100} />
                <p>{student.email}</p>
                <button onClick={()=>delet(index)} className='btn btn-danger'>Delete</button>
                <button onClick={()=>edit(index)} className='btn btn-primary'>Edit</button>
            </div>
        ))}
    </div>
  )
}

export default DisplayStudent