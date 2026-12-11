 
import { useState } from "react";
import Tasks from "./Tasks";

function Tasklist() {

    let [shree, setbackground] = useState([]);
    let [name, setname] = useState("");

    function addtask() {

        if (name.trim() === "") {
            return;
        }

        let newtask = {
            name: name,
            id: Date.now(),
            completed: false
        };

        setbackground([...shree, newtask]);
        setname("");
    }

    function deletetask(id) {
        setbackground(shree.filter((x) => x.id !== id));
    }

    function completetask(id) {
        setbackground(
            shree.map((x) =>
                x.id === id
                    ? { ...x, completed: !x.completed }
                    : x
            )
        );
    }

    return (
        <>
            <h2>My Task List</h2>
               <img
            src="/todo-screenshot.png"
            alt="My To Do List"
            width="400"
        />
            <div className="inputbox">

                <input
                    type="text"
                    value={name}
                    onChange={(e) => setname(e.target.value)}
                    placeholder="Enter task name"
                />

                <button onClick={addtask}>
                    Create
                </button>

            </div>

            {shree.map((y) => (
                <Tasks
                    key={y.id}
                    name={y.name}
                    completed={y.completed}
                    deleteTask={() => deletetask(y.id)}
                    completeTask={() => completetask(y.id)}
                />
            ))}

        </>
    );
}

export default Tasklist;
