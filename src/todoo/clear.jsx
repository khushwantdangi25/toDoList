import styles from "./todo.module.css";

export const Clear = ({handleClear}) =>{
    return <>
      <div className= {styles.clear}>
              <button type = "button" onClick={handleClear}>clear</button>
     </div>
    </>
}