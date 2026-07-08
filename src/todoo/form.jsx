import styles from "./todo.module.css";

export const Form = ({inputValue , handleChangeInput,handleAdd}) =>{
    return <>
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
    </>
}