import './App.css'
import Accordion from './Components/Accordion/Index'
import RandomColor from './Components/random-color'
import StarRating from './Components/star-rating'

function App() {
  return (
    <>
      <div>
        {/* <Accordion></Accordion> */}
        {/* <RandomColor></RandomColor> */}
        <StarRating noOfStars={10}></StarRating>
       </div>
    </>
  )
}

export default App
