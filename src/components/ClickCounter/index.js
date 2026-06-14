import {Component} from 'react'
import './index.css'
class ClickCounter extends Component {
  state = {count: 0}
  onIncrement = () => {
    this.setState(prevState => ({count: prevState.count + 1}))
  }
  render() {
    const {count} = this.state
    return (
      <div className="container">
        <h1 className="heading">
          The Button has been Clicked
          <span style={{color: '#c20a72'}}> {count} </span> Times
        </h1>
        <p className="description">Click the Button to Increase the Count</p>
        <button className="button" onClick={this.onIncrement}>
          Click Me
        </button>
      </div>
    )
  }
}
export default ClickCounter
