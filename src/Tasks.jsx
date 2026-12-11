function Tasks(props) {
    return (
        <div>
            <h3 style={{
                textDecoration: props.completed ? "line-through" : "none"
            }}>
                {props.name}
            </h3>
            <button onClick={props.completeTask}>
    {props.completed ? "Undo" : "Complete"}
</button>

            <button onClick={props.deleteTask}>Delete</button>

            
        </div>
    );
}

export default Tasks;