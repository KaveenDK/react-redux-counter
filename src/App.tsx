import React, { use } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import CountCart from './components/countCart'
import { decrement, increment, setValue } from './redux/action/counterAction'

const App = () => {

  // const data = useSelector((state: any) => {
  //   return state?.counter?.count
  // })
  // console.log(data)

  const data = useSelector((state: any) => state?.counter?.count)

  const dispatch = useDispatch()

  const handleIncrement = () => {
    dispatch(increment())
  }

  const handleDecrement = () => {
    dispatch(decrement())
  }

  const handleSetValue = () => {
    dispatch(setValue(0))
  }

  return (
    <div>
      <h1>Redux Toolkit Basic</h1>
      <h2>Count: {data}</h2>
      <CountCart/>
      <button onClick={handleIncrement}>Increment</button>
      <button onClick={handleDecrement}>Decrement</button>
      <button onClick={handleSetValue}>Reset</button>
    </div>
  )
}

export default App