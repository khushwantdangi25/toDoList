import styles from "./todo.module.css";
export const Output = ({ list, handleDelete , handleDone }) => {
  return (
    <>
      <div>
        {list.map((n) => {
          return (
            <div className = {n.checked ? styles.completed : styles.output} key={n.id}>
              <div  className = {n.checked ? styles.contentDone : styles.content}>
               <h2>
                {n.content}
                </h2> 
              </div>

              <div className={n.checked ? styles.deleteDone : styles.delete}>
                <button onClick={() => handleDelete(n.id)} type="button">
                  delete
                </button>
              </div>
              <div className={n.checked ? styles.doneDone : styles.done}>
                <button onClick={() => handleDone(n.id)} type="button">
                  done
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};
