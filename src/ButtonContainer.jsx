import style from "./ButtonContainer.module.css";
const ButtonContainer = ({onButtonClick}) => {
  const buttonNames = [
    "C",
    "1",
    "2",
    "+",
    "3",
    "4",
    "-",
    "5",
    "6",
    "*",
    "7",
    "8",
    "/",
    "9",
    "0",
    "=",
    ".",
  ];
  return (
    <div className={style.buttonsContainer}>
      {buttonNames.map((item)=> (
        <button className={style.button} key={item} onClick={()=>onButtonClick(item)}>{item}</button>
      ))}
    </div>
  );
};
export default ButtonContainer;
