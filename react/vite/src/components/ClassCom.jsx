// To understand class component.

import React from "react";
class ClassCom extends React.Component {
    constructor() {
        super();
        this.state = {
            num: 5
        }

        // this.timer = setInterval(() => {
        //     console.log("hello class component");
        // }, 1000);
    }

    async fetchData(){
        console.log("data fetching...");            
    }
    //life cycle methods of class component
    componentDidMount(){
        this.fetchData()
    }
    componentDidUpdate(prevProps,prevState){
        if(prevState.num !== this.state.num){
            this.fetchData()
        }
    }
    componentWillUnmount(){
        // clearInterval(this.timer) 
        console.log("Unmount");
        
    }

    render() {
        const { props: { name }, state: { num } } = this;
        console.log(name);

        return (
            <div>
                <h1>{name}</h1>
                <h1>
                    Class Component
                </h1>
                <button onClick={() => {
                    this.setState({
                        num: num + 1,
                    })
                }} className="px-4 py-2 bg-gray-400 text-white rounded-lg hover:bg-blue-600 ">increment</button>
                <p>{num}</p>
            </div>
        )
    }

}
export default ClassCom