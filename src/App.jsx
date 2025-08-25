import Display from "./display";
import ButtonContainer from "./ButtonContainer";
import style from  "./App.module.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { useState } from "react";

function App(){

  const [calVal,setCalVal] = useState("");

  const onButtonClick = (textClicked) =>{
    if(textClicked==='C'){
      setCalVal("");
    }else if(textClicked==='='){
       let val = eval(calVal);
       setCalVal(val);
    }else setCalVal(calVal+textClicked);
  }

  return (
    <>
    <div className={style.calculator}>
      <Display calVal = {calVal}></Display>
      <ButtonContainer onButtonClick = {onButtonClick}></ButtonContainer>
    </div>
    </>
  )
}

export default App
