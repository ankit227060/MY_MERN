// import Product from "./components/Product";

// let shoedata = [
//   { id : 1, title: "nike shoes", price: 577 },
//   { id : 2, title: "air jordan shoes", price: 345 },
//   { id : 3, title: "bata shoes", price: 899 },
//   { id : 4, title: "adidas shoes", price: 1200 },
// ];

// function App() {
//   // let a = 5
//   // let b = 6
//   // let c = a + b
//   // console.log(c);
//   // return (
//   //   <h1>{c}</h1>
//   // )

//   // return (
//     <div>
//       {shoedata.map((data) => <Product key={data.id} title={data.title} price={data.price} />)}
//       {/* <Product title="nike shoes" price="577" />
//       <Product title="air jordan shoes" price="345" />
//       <Product title="bata shoes" price="899" />
//       <Product title="adidas shoes" price="1200" /> */}
//     </div>
//   // )
// }
// export default App;

// // simple counter app:-
// import { useState } from "react";

// function App() {
//   let [data, setData] = useState(0); // this hook returns an array of two elements[current value, function to update the value].
//   // let count = 0;
//   function increase() {
//     setData(data+1);
//     // console.log("hello++")
//     // count++;
//     // console.log(count);
//   }
//   function decrease() {
//     setData(data-1);
//     // console.log("hello--")
//     // count--;
//     // console.log(count);
//   }
//   return (
//     <>
//       <h1>Counter</h1>
//       <button onClick={increase}>Increase</button>
//       <h2>{data}</h2>
//       <button onClick={decrease}>Decrease</button>
//     </>
//   )
// }
// export default App;

// // Form handling in react:-
// import { useState } from "react";
// function App() {
//     const [email, setEmail] = useState("");
//     const [password, setPassword] = useState("");
//     function formSubmit(e) {
//         e.preventDefault();
//         console.log({ email, password });

//     }
//     function handleEmail(e) {
//         setEmail(e.target.value);
//     }
//     function handlePassword(e) {
//         setPassword(e.target.value);
//     }
//     return (
//         <form action="">
//             <input type="text" placeholder="enter your email" onChange={handleEmail} value={email} />
//             <br />
//             <br />
//             <input type="password" placeholder="enter your password" onChange={handlePassword} />
//             <br />
//             <br />
//             <button onClick={formSubmit}>Login</button>
//         </form>
//     )
// }
// export default App;

// // Clint-site Routing in react:-
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Body from "./components/Body";
// import Resume from "./components/Resume";
// import Home from "./components/Home";
// import PageNotFound from "./components/PageNotFound";
// import Project from "./components/Project";
// import About from "./components/About";
// import Contact from "./components/Contact";

// function App() {
//     return (
//         <BrowserRouter>
//             <Routes>
//                 <Route path="/" element={<Home />} >
//                     <Route path="/Body" element={<Body />} />
//                     <Route path="/resume" element={<Resume />} />
//                     <Route path="/project" element={<Project />} />
//                     <Route path="/about" element={<About />} />
//                     <Route path="/contact" element={<Contact />} />
//                     <Route path="*" element={<PageNotFound />} />
//                 </Route>
//             </Routes>
//         </BrowserRouter>
//     );
// }
// export default App;

// // Prop drilling and using context API to avoid it in react:-
// import { createContext, useContext } from "react";
// let userContext = createContext("Sami");
// function App() {
//     return (
//         <userContext.Provider value="Sami">
//             <div style={{ border: "2px solid red", padding: "20px" }}>
//                 <h1>App</h1>
//                 <GrandParent /> {/* remove username from everwhere before using context api*/}
//             </div>
//         </userContext.Provider>
//     )
// }

// export default App;

// function GrandParent({ username }) {
//     return (
//         <div style={{ border: "2px solid green", padding: "20px" }}>
//             <h1>GrandParent</h1>
//             <Parent username={username} />
//         </div>
//     )
// }
// function Parent({ username }) {
//     return (
//         <div style={{ border: "2px solid black", padding: "20px" }}>
//             <h1>Parent</h1>
//             <Child username={username} />
//         </div>
//     )
// }
// function Child({username}) {
//     let name = useContext(userContext) 
//     console.log(name);

//     return (
//         <div style={{ border: "2px solid blue", padding: "20px" }}>
//         <h1>Child</h1>
//         {/* <p>{username}</p> */}
//         <p>{name}</p>
//         </div>
//         // <userContext.Consumer>{
//         //     (name)=>{
//         //         console.log(name);
//         //     }
//         // }
//         // </userContext.Consumer>
//     )
// }

// // Class Component:-
// import { Route, Routes, BrowserRouter } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import FunctionCom from "./components/FunctionCom";
// import ClassCom from "./components/ClassCom";

// function App() {
//     return (
//         <BrowserRouter>
//         <Routes>
//             <Route path="/" element={<Navbar />}>
//                 <Route path="/" element={<FunctionCom name="Sami"/>} />
//                 <Route path="/classCom" element={<ClassCom name="sharma"/>} />
//                 <Route path="*" element={<h1>Page not found 404...</h1>}/>
//             </Route>
//         </Routes>
//         </BrowserRouter>
//     );
// }

// export default App;

// // Redux toolkit:-
// import { useSelector, useDispatch } from "react-redux";
// import { decrement, increment, reset } from "./utility/counterSlice";
// function App() {
   
//     const dispatch = useDispatch();
//     const data = useSelector((state) => state.counter) // re-render
//     console.log(data.count);
//     function handleInc(){
//       dispatch(increment())
//     }
//     function handleDec(){
//       dispatch(decrement())
//     }
//     function handleReset(){
//       dispatch(reset())
//     }
    
//   return (
//     <>
//     <div>
//     <h1>Redux toolkit</h1>
//     <h1>{data.count}</h1>
//     <button onClick={handleInc}>Increment</button>
//     <button onClick={handleDec}>Decrement</button>
//     <button onClick={handleReset}>Reset</button>
//     </div>
//     </>
//   )
// }
// export default App;

// // useMemo and useCallback hooks:-
// import React, {memo, useCallback, useMemo, useState} from "react";

// function App() {
//     const [count, setCount] = useState(0);

//     const CalSumEven = useMemo(() => {
//         console.log("calSumEven called");
//         let sum = 0;
//         for (let i = 0; i <= 10; i= i+2) {
//                 sum += i;
//         }
//         return sum;
//     }, []);

//     console.log(CalSumEven);

//     //un-memoized function(re-created on every render)
//     // function hello(){
//     //     console.log("hello");
//     // }

//     //memoized function(same function instance between renders)
//     const hello = useCallback(()=>{
//         console.log("hello");
//     },[]);
//   return (
//     <div>
//       <h1>App component</h1>
//       <p>{count}</p>
//       <button onClick={()=>setCount((prev)=> prev + 1)}>click</button>
//       <Child handleClick={hello}/> 
//     </div>
//   )
// }
// const Child = memo(({handleClick})=>{  // memo is a HOC it will prevent re-rendering of child component if props are not changed.
//     console.log("child rendered");
//     return(
//             <div>
//                 <h1>Child component</h1>
//                 <button onClick={handleClick}>click child btn</button>
//             </div>
// )});
// export default App