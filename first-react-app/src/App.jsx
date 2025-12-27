// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import './App.css'
import { posts } from './Data/posts'
import Footer from './Footer'
import Header from './Header'
import { useState } from 'react'
import btnModule from './button.module.css'


function App() {

  let [state, setState] = useState(false);

  return (
    <>
      <div className="main">
        <button className={btnModule.btn} onClick={() => setState(!state)}>
          {
            (state)?'Hide' :'Show'
          }
        </button>

        {
          (state) ?
            <p className="text">Hi welcome to first react app ternary operator implementation</p>
            : ''
        }
        <Header />

        <div className="cardParent">
          {
            posts.map((p) => {
            return (
              <>
                <Card pitems={p} />
              </>
            )
        })}

        </div>
        <Footer/>
      </div>

    </>
  )
}

export default App

function Card({pitems}) {
  return (
    <div className="cardDiv">
      <h1>Card Div</h1>
      <h2>{pitems.id }</h2>
    </div>
  )
}
