import { useState } from "react";
import styles from "./todo.module.css";
export const Todo = () => {

  //useState 
  const [inputValue, setInputValue] = useState("");
  const [list, setList] = useState([]);
  const [Datetime , setDateTime ] =  useState("");

  //handlers 
  const handleChangeInput = (val) => {
    setInputValue(val);
  };
  const handleAdd = (e) => {
    e.preventDefault();
    setList([...list, inputValue]);
    setInputValue("");
  };
  const handleDelete = (indexToDelete) => {
  setList((prevList) =>
    prevList.filter((_, index) => index !== indexToDelete)
  );
};
  
setInterval(() =>{
  const now = new Date();
  const d = now.toLocaleDateString();
  const t = now.toLocaleTimeString();
  setDateTime(`${d} - ${t}`);
})
  
 const handleDone = () =>{
      
 }
  return (
    <>
      <section className={styles.todocontainer}>
        <h1>ToDo List</h1>
        <h2>{Datetime}</h2>
        <section className={styles.form}>
          <form className={styles.input}>
            <div className={styles.todoinput}>
              <input
                type="text"
                autoComplete="off"
                placeholder="Enter"
                onChange={(e) => handleChangeInput(e.target.value)}
                value={inputValue}
              />
            </div>
            <div>
              <button
                type="submit"
                className={styles.todobutton}
                onClick={handleAdd}
              >
                Add
              </button>
            </div>
          </form>
        </section>
        <div>
          {list.map((n, i) => {
            return (
              <div className={styles.output} key={i}>
                
                <div className={styles.content}>
                      <h2>{n}</h2>
                </div>
                
                <div className={styles.delete}>
                    <button onClick = {() => handleDelete(i)}type="submit">delete</button>
                </div>
                <div className={styles.done}>
                  <button onClick={handleDone} type="submit">done</button>
                </div>
                
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
};
