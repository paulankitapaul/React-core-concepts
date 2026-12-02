
import './App.css'
import Team from './Team'
import Users from './Users'

function App() {
  function handleButton(){
    alert("event handler button clicked")
  }
  function parameter(num){
    alert(num + 5)
  }

  return (
    <>
      <section id="center">

        <div>
          <h1>React Core concepts 2</h1>
          <Users></Users>
          <Team></Team>
          <button onClick={handleButton}>button-one</button>
          <button onClick={()=>{alert("handle button two clicked")}}>button-two</button>
          <button onClick={()=>{parameter(4)}}>Button-three</button>

        </div>

      </section>

      


    </>
  )
}

export default App
