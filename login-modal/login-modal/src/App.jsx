import { useState } from 'react';
import './App.css'

function App() {
  let [modal, setModal] = useState(false);
  return (
    <div>
      <button className='btn1'>error</button>

      <button className='btn' onClick={()=>setModal(!modal)}>Enquire now</button>
      <div className={ modal ?'modalParent' : ''}></div>
      <div className={`modalDiv ${modal ? 'modalDivShown' : ''}`}>
        <h2>Enquire now
<br></br><br /><br />
          <span onClick={()=>setModal(!modal)}>&times;</span>
        </h2>
      </div>
      
    </div>
  )
}
export default App;