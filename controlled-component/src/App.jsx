import React, { useState } from 'react'
import './App.css'


export default function App() {

//Enquiry form handling using controlled components
  let [form, setForm] = useState({
    uname: '',
    umail: '',
    upw: '',
    utext: '',
    index:''   //is used for editing the existing record/form.
  })
  
//saves the user data
  let changeInput = (event) => {
    let newForm = { ...form };
    let name = event.target.name;
    let input = event.target.value;

    newForm[name] = input;
    setForm(newForm);
  }

  //saves multiple forms
  let [multipleForms, setMultipleForms] = useState([]); 
  let handleForms = (e) => {

    e.preventDefault(); 

    let newForm = {
    uname: form.uname,
    umail:form.umail,
    upw: form.upw,
    utext: form.utext
    }
    
    
    //if (form.index==="") means that if the record has index="" then this block runs , index="" happens
    //when the record is a new one . For an old record to be updated, index is assigned a value so it wont be
    //"" in that case
  if (form.index==="") {
    //Filters data if email or number already exists
      let filterData = multipleForms.filter((v) => v.umail === newForm.umail);

      if (filterData.length === 1) {
        alert("This mail already exists!!");
      }
      else {
        let allForms = [...multipleForms, newForm];
        setMultipleForms(allForms);

        setForm({
            uname: '',
            umail: '',
            upw: '',
            utext: '',
            index:''  
    })
      }
    }

    //When index !=="", it indicates that the form that is submitted is the one to update
    // an existing one. So else block runs to update the existing form
  else
    {
    let editIndex = form.index;
    let oldData = multipleForms;
    
    //This filter checks if the edited mail is equal to an existing mail.If yes then it shows an error
    let checkFilter = multipleForms.filter((v, i) => ( v.umail === form.umail && i != editIndex ))
    
        if(checkFilter.length===0)
        {
              oldData[editIndex]['uname']= form.uname;
              oldData[editIndex]['umail']= form.umail;
              oldData[editIndex]['upw']= form.upw;
              oldData[editIndex]['utext'] = form.utext;
              
            setMultipleForms(oldData); 
            
            setForm({
                    uname: '',
                    umail: '',
                    upw: '',
                    utext: '',
                    index:''  
                  })
        }
        else
        {
          alert("This mail already exists!!");
        }
      

    }

}
  
  //delete a form when delete button is clicked from the table
  let deleteRow = (indexNumber) => {

    let filterDataAfterDelete = multipleForms.filter((v, i) => i !== indexNumber);
    setMultipleForms(filterDataAfterDelete);
  }

  //assigns the index number to the row to be updated and shows that row input in the placeholders
  let editRow = (indexNum) => {
    let editRecord = multipleForms.filter((v, i) => i == indexNum)[0];
    editRecord.index = indexNum;

    setForm(editRecord);
  }

  return (
    <div>
      {multipleForms.length}
      <h1>FORM</h1>
      <form onSubmit={handleForms}>
        <label htmlFor="mail" >Email</label><br />
        <input type="email" onChange={changeInput} name='umail' id='mail' value={form.umail}/><br /><br />
        
        <label htmlFor="pw">Password</label><br />
        <input type="password" onChange={changeInput} name='upw' id='pw' value={form.upw}/><br /><br />

        <label htmlFor="name" >Name</label><br />
        <input type="text" onChange={changeInput} name="uname" id='name' value={form.uname}/><br /><br />
        
        <label htmlFor="text">Feedback</label><br />
        <textarea name="utext" onChange={changeInput} id="text" value={form.utext}></textarea><br /><br />

        <button type="submit" >{form.index===""?'Save' : 'Update' }</button>

        {/* Show user data */}
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Password</th>
              <th>Feedback</th>
            </tr>
          </thead>
          {
            multipleForms != ''
            ?
            multipleForms.map((v,index) => {
              return (
              <tbody>
                <tr key={index}>
                  <td>{v.uname }</td>
                  <td>{v.umail }</td>
                  <td>{v.upw }</td>
                  <td>{v.utext}</td>
                    <button id="deleteButton" type='button' onClick={() => deleteRow(index)}>Delete</button>
                    <button type='button' id='updateButton' onClick={()=>editRow(index)}> Update</button>
                </tr>
              </tbody>
            )
            })
            
            :
            <tr>
              <td colSpan={4}>No data found!</td>
            </tr>
          }
          
        </table>
      </form>
    </div>
  )
}
