import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { Provider } from 'react-redux'
import store from './utility/store.js'


// default import
// import sami from './sami.jsx'

// named import
// import {sami} from './sami.jsx'

createRoot(document.getElementById('root')).render
  (
    //  <sami/> // new version
    // sami() // older version
      // <StrictMode>
      <Provider store={store}>
        <App />
      </Provider>
      // </StrictMode>

    // <h1>hello world</h1> 
  )