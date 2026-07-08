import { useEffect, useState } from "react";
import styles from "./todo.module.css";
import { Form } from "./form";
import { Output } from "./output";
import { Clear } from "./clear";
import { Time } from "./time";

export const Todo = () => {
  // useState
  const [inputValue, setInputValue] = useState({
    id: "",
    content: "",
    checked: false,
  });

  const [list, setList] = useState([]);
  const [dateTime, setDateTime] = useState("");

  // handlers
  const handleChangeInput = (val) => {
    setInputValue({
      id: Date.now(), // unique id
      content: val,
      checked: false,
    });
  };

  const handleAdd = (e) => {
    e.preventDefault();

    const { id, content, checked } = inputValue;

    // Don't add empty todo
    if (!content.trim()) return;

    // Check duplicate
    const dup = list.find((item) => item.content === content);
    if (dup) return;

    // Add new todo
    setList([...list, { id, content, checked }]);

    // Clear input
    setInputValue({
      id: "",
      content: "",
      checked: false,
    });
  };

 const handleDelete = (id) => {
  setList(list.filter((item) => item.id !== id));
};

  const handleDone = (id) =>{
    let newlist = list.map((item) =>{
      if(item.id === id){
        item.checked = !item.checked;
      }
      return item;
    })
    setList(newlist);
    
  }

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const d = now.toLocaleDateString();
      const t = now.toLocaleTimeString();
      setDateTime(`${d} - ${t}`);
    };

    updateTime();

    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleClear = () => {
    setList([]);
  };

  return (
    <>
      <section className={styles.todocontainer}>
        <Time Datetime={dateTime} />

        <section className={styles.form}>
          <Form
            inputValue={inputValue.content}
            handleChangeInput={handleChangeInput}
            handleAdd={handleAdd}
          />
        </section>

        <Output
          list={list}
          handleDelete={handleDelete}
          handleDone ={handleDone}
        />

        <Clear handleClear={handleClear} />
      </section>
    </>
  );
};