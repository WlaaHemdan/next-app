"use client";

import { useState, useEffect } from "react";

const Todo = () => {
  const [todo, setTodo] = useState({});
  useEffect(() => {
    async function fetchData() {
      const res = await fetch("https://jsonplaceholder.typicode.com/todos/1");
      const data = await res.json();
      setTodo(data);
    }
    fetchData();
  }, []);
  return (
    <div>
      <p>From Component: {todo.title}</p>
    </div>
  );
};

export default Todo;
