
import React from "react"
let arr=["apple","mango","orange","grapes","banana"]






//function Items(){
    //return(
      //  <div>
        //    <li>apple</li>
          //  <li>mango</li>
            //<li>orange</li>
           // <li>grapes</li>
           // <li>banana</li> 
       // </div>
  //  )
// }

function Items(){
    return(
        <React.Fragment>
            {arr.map(e=><li>{e}</li>)} //list rendering
        </React.Fragment>
    )
}









export function UnorderFruits(){
    return(
        <ul>
            <Items/>
        </ul>
    )
}





function OrderFruits(){
    return(
        <ol>
            <Items/>
        </ol>
    )
}

export default OrderFruits