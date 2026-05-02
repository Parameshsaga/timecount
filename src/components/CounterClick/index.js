import {Component} from 'react'

import './index.css'
class CounterClick extends Component{
    state = {
        count: 0,
    } 

    onIncrementCount =() => {
        this.setState(prevState => ({
            count : prevState.count +1
        }))
    }

    render() {
        const {count} = this.state 

        return (
            <div className='counter-container'>
                <h1 className='heading'>The Button has been clicked 
                    <br/><span className='span-element'>{count}</span> time</h1>
   
                <p className='description'>Click the button to increase the count!</p>
                <div className='button-container'>
                    <button type ="button" className='btn-element'  onClick ={this.onIncrementCount}>Click Me!</button>
                </div>
            </div>
        )
    }
}

export default CounterClick