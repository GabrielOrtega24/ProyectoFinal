import { Fragment, useState, useRef } from "react"
import { v4 as uuid} from 'uuid';
import TodoItem from "./TodoItem"
import TodoHeader from "./TodoHeader"

function TodoList() {
  const [todos, setTodos] = useState([
    {id:1, task:'Tarea 1', completed: false},
    {id:2, task:'Tarea 2', completed: false},
    {id:3, task:'Tarea 3', completed: false},
    {id:4, task:'tarea 4', completed: true}
  ])
  const taskRef = useRef();

  const agregarTarea = ()=> {
    const task = taskRef.current.value;

    if (task === '') return;

    setTodos((prevTodos)=>{
      const newTask = {
        id: uuid(),
        task : task
      }
      return[...prevTodos, newTask]
    })

    taskRef.current.value = '';
  }

  const quitarUltimaTarea = () => {
    if (todos.length === 0) return;
    const nuevasTareas = [...todos];
    nuevasTareas.pop();
    setTodos(nuevasTareas);
  }

  const cambiarEstadoTarea = (id) => {
    const newTodos = [...todos];
    const todo = newTodos.find((todo)=> todo.id===id)
    todo.completed = !todo.completed;
    setTodos(newTodos);
  }

  const cantidadTareas = () => {
    return todos.filter((todo) => !todo.completed).length;
  }

  const cantidadTareasCompletadas = () => {
    return todos.filter((todo) => todo.completed).length;
  }

  const ResumenTareas = () => {
    const cant = cantidadTareas()
    let texto = `Resumen Tareas Pendientes: ${cant}`;
    let colorEstilo = "border-primary bg-primary text-primary";

    if (cant === 1) {
        texto = "Solo queda una tarea pendiente";
        colorEstilo = "border-warning bg-warning text-warning"; // Cambia a amarillo/naranja
    } else if (cant === 0) {
        texto = "No hay más tareas pendientes";
        colorEstilo = "border-success bg-success text-success"; // Cambia a verde
    }

    return (
        <div className={`border border-2 bg-opacity-10 text-center p-3 mt-4 rounded ${colorEstilo}`}>
            <h2 className="fs-4 m-0 fw-bold">{texto}</h2>
        </div>
    )
  }

  const ResumenTareasCompletadas = () => {
    const cantFinalizadas = cantidadTareasCompletadas()
    return (
        <div className="bg-secondary bg-opacity-10 text-center p-2 mt-3 mb-4 rounded border border-secondary">
            <h3 className="text-secondary fs-6 m-0">Tareas Realizadas: {cantFinalizadas}</h3>
        </div>
        );
      }

  return (
    <Fragment>
        <TodoHeader/>
        <div className="input-group mt-4 mb-4">
          <input ref={taskRef} placeholder='Ingrese una tarea' className="form-control" type="text"></input>
          <button onClick={agregarTarea} className='btn btn-success ms-2'>+</button>
          <button onClick={quitarUltimaTarea} className='btn btn-danger ms-2'>-</button>
        </div>

        <ul className="list-group">
            {todos.map((todo)=>(
              <TodoItem todo={todo} key={todo.id} cambiarEstado={cambiarEstadoTarea}></TodoItem>
            ))}
        </ul>
        <ResumenTareas/>
        <ResumenTareasCompletadas/>
    </Fragment>  
  )
}

export default TodoList