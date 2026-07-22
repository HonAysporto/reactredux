import React, { useState } from "react";
import AddStudent from "./AddStudent";
import DisplayStudent from "./DisplayStudent";

const Formm = () => {
    
    const [allStudents, setallStudents] = useState([])
    const [editingIndex, seteditingIndex] = useState(0)
    const [editingStudent, seteditingStudent] = useState({})
    const [editing, setediting] = useState(false)

        const register =(student)=> {
        setallStudents([student, ...allStudents]);
    }

        const delet = (index) => {
            let newAllStudent = [...allStudents]
            newAllStudent.splice(index, 1)
            setallStudents(newAllStudent);   
        }

        const edit = (index) => {
            setediting(true)
            seteditingIndex(index);
          seteditingStudent(allStudents[index])   
        }

        const changeinfo = (student) => {
             let newAllStudent = [...allStudents]
              newAllStudent[editingIndex] = student
              setallStudents(newAllStudent); 
              setediting(false)
        }

  

 
  return (
    <>
 
    <AddStudent register={register } editingStudent={editingStudent} editing={editing} changeinfo={changeinfo}/>
    <DisplayStudent allStudents={allStudents} delet={delet} edit={edit}/>
 

</>
  );
};

export default Formm;
