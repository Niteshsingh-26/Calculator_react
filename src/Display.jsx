import style from "./Display.module.css";

const Display=({calVal})=>{
    return(
        <input type="text" className={style.display} value={calVal} readOnly></input>
    )
}
export default Display;