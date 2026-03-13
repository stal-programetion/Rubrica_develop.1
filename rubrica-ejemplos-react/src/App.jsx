import { useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, reset } from './store/redux/counterSlice'
import { useThemeManager } from './context/ThemeManagerContext'
import { useTaskStore } from './store/zustand/useTaskStore'
import './App.css'

function LocalStateExample() {
  const [nombre, setNombre] = useState('')
  const [likes, setLikes] = useState(0)

  const mensaje = useMemo(() => {
    if (!nombre) {
      return 'Escribe tu nombre para ver un estado reactivo.'
    }

    return `Hola, ${nombre}. Tienes ${likes} likes.`
  }, [likes, nombre])

  return (
    <article className="card">
      <h2>a) State en React</h2>
      <p>
        El <code>state</code> es la memoria interna del componente. Cuando cambia,
        React vuelve a renderizar la vista.
      </p>
      <div className="controls">
        <input
          value={nombre}
          onChange={(event) => setNombre(event.target.value)}
          placeholder="Escribe tu nombre"
        />
        <button type="button" onClick={() => setLikes((prev) => prev + 1)}>
          Dar like
        </button>
        <button type="button" onClick={() => setLikes(0)}>
          Reiniciar likes
        </button>
      </div>
      <p className="result">{mensaje}</p>
    </article>
  )
}

function StateManagerExample() {
  const { mode, toggleMode } = useThemeManager()

  return (
    <article className="card">
      <h2>b) Manejador de estados</h2>
      <p>
        Un manejador de estado organiza datos compartidos. Aqui usamos
        <code> Context + useReducer </code>
        para centralizar cambios de tema.
      </p>
      <div className="controls">
        <button type="button" onClick={toggleMode}>
          Cambiar modo
        </button>
      </div>
      <p className="result">Modo actual del contexto: {mode}</p>
    </article>
  )
}

function ReduxExample() {
  const count = useSelector((state) => state.counter.value)
  const dispatch = useDispatch()

  return (
    <article className="card">
      <h2>c) Redux</h2>
      <p>
        Redux guarda el estado global en un <code>store</code>. Los componentes
        leen con <code>useSelector</code> y actualizan con <code>dispatch</code>.
      </p>
      <div className="controls">
        <button type="button" onClick={() => dispatch(decrement())}>
          -1
        </button>
        <button type="button" onClick={() => dispatch(increment())}>
          +1
        </button>
        <button type="button" onClick={() => dispatch(reset())}>
          Reset
        </button>
      </div>
      <p className="result">Contador global Redux: {count}</p>
    </article>
  )
}

function ZustandExample() {
  const [taskName, setTaskName] = useState('')
  const tasks = useTaskStore((state) => state.tasks)
  const addTask = useTaskStore((state) => state.addTask)
  const toggleTask = useTaskStore((state) => state.toggleTask)
  const clearDoneTasks = useTaskStore((state) => state.clearDoneTasks)

  const handleAddTask = () => {
    const cleanedTask = taskName.trim()

    if (!cleanedTask) {
      return
    }

    addTask(cleanedTask)
    setTaskName('')
  }

  return (
    <article className="card">
      <h2>d) Zustand</h2>
      <p>
        Zustand es un manejador de estado global minimalista. Se crea una
        tienda con funciones y cada componente toma solo lo que necesita.
      </p>
      <div className="controls">
        <input
          value={taskName}
          onChange={(event) => setTaskName(event.target.value)}
          placeholder="Nueva tarea"
        />
        <button type="button" onClick={handleAddTask}>
          Agregar
        </button>
        <button type="button" onClick={clearDoneTasks}>
          Limpiar completadas
        </button>
      </div>
      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id}>
            <label>
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => toggleTask(task.id)}
              />
              <span className={task.done ? 'done' : ''}>{task.name}</span>
            </label>
          </li>
        ))}
      </ul>
    </article>
  )
}

function App() {

  return (
    <main className="layout">
      <header>
        <h1>Ejemplos basicos de manejo de estado en React</h1>
        <p>
          App sencilla para la tarea: state, manejador de estados, Redux y
          Zustand.
        </p>
      </header>

      <section className="grid">
        <LocalStateExample />
        <StateManagerExample />
        <ReduxExample />
        <ZustandExample />
      </section>
    </main>
  )
}

export default App
