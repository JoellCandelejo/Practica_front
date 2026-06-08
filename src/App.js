import { Item } from './js/Item';
import { Button } from './js/Button';
import './App.css';
import React from 'react';
import { TodoList } from './js/TodoList';
import { Header } from './js/Header';
import { Search } from './js/Search';

function App() {

  const API_URL =
    'http://localhost:8080/reactservices/services.php';

  const [tasks_m, setTasks] = React.useState([]);
  const [searchValue, setSearchValue] =
    React.useState('');

  // CARGAR TAREAS
  const loadTasks = async () => {

    try {

      const response =
        await fetch(API_URL);

      const data =
        await response.json();

      setTasks(data);

    } catch (error) {

      console.error(
        'Error al consumir el servicio:',
        error
      );

    }

  };

  React.useEffect(() => {

    loadTasks();

  }, []);

  // CONTADORES
  const numberTasksCompleted =
    tasks_m.filter(
      task => task.completed
    ).length;

  const totalTasks =
    tasks_m.length;

  // BUSCADOR
  const searchTodos =
    tasks_m.filter((task) => {

      const searchText =
        (searchValue || "")
        .toLowerCase();

      return (task.text || "")
        .toLowerCase()
        .includes(searchText);

    });

  // COMPLETAR
  const completedTasks = (text) => {

    const newTasks = [...tasks_m];

    const indexTasks =
      newTasks.findIndex(
        task => task.text === text
      );

    if (indexTasks !== -1) {

      newTasks[indexTasks]
        .completed = true;

      setTasks(newTasks);

    }

  }

  // ELIMINAR
  const deleteTasks = async (id) => {

    try {

      await fetch(API_URL, {

        method: 'DELETE',

        headers: {
          'Content-Type': 'application/json'
        },

        body: JSON.stringify({
          id: id
        })

      });

      const newTasks =
        tasks_m.filter(
          task => task.id !== id
        );

      setTasks(newTasks);

    } catch(error) {

      console.error(
        'Error al eliminar:',
        error
      );

    }

  }

  // AGREGAR
  const addTask = async (text) => {

    try {

      const response =
        await fetch(API_URL, {

          method: 'POST',

          headers: {
            'Content-Type':
              'application/json'
          },

          body: JSON.stringify({
            text: text
          })

        });

      const newTask =
        await response.json();

      if (newTask.text) {

        setTasks((prevTasks) => [
          ...prevTasks,
          newTask
        ]);

      }

    } catch(error) {

      console.error(
        'Error al agregar tarea:',
        error
      );

    }

  }

  return (

    <React.Fragment>

      <Header
        completed={
          numberTasksCompleted
        }
        total={totalTasks}
      />

      <Search
        searchValue={searchValue}
        setSearchValue={
          setSearchValue
        }
      />

      <TodoList>

        {searchTodos.map(task => (

          <Item
            key={task.id}
            text={task.text}
            completed={task.completed}
            onCompleted={() =>
              completedTasks(
                task.text
              )
            }
            onDelete={() =>
              deleteTasks(
                task.id
              )
            }
          />

        ))}

      </TodoList>

      <Button addTask={addTask} />

    </React.Fragment>

  );

}

export default App;