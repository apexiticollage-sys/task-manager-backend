const express = require('express');
const app = express();
const PORT = 3000;

// 1. Middleware: Tell our server to understand JSON data
app.use(express.json());

// 2. Our temporary "database"
// We will just use a simple list (array) in memory for now.
// I added a couple of starter tasks in there!
let tasks = [
    { id: 1, title: "Record next YouTube gaming video", isCompleted: false },
    { id: 2, title: "Play a match of BGMI", isCompleted: false }
];

// 3. GET Route: Fetch all tasks
// When the Flutter app asks for tasks, we send back our list as JSON.
app.get('/tasks', (req, res) => {
    res.json(tasks);
});

// 4. POST Route: Add a new task
// When the Flutter app sends a new task, we add it to our list.
app.post('/tasks', (req, res) => {
    const newTask = {
        id: tasks.length + 1,     // Automatically generate a new ID
        title: req.body.title,    // Grab the text the user typed in
        isCompleted: false        // By default, a new task isn't done yet
    };
    
    tasks.push(newTask); // Save it to our "database"
    
    // Send a success message back to the app
    res.status(201).json({ message: "Task added successfully!", task: newTask });
});

// 5. PUT Route: Update a task (Check/Uncheck)
// The ":id" part lets us pass the specific task number in the URL
app.put('/tasks/:id', (req, res) => {
    // Grab the ID from the URL and turn it into a number
    const taskId = parseInt(req.params.id); 
    
    // Search our list to find the task with that exact ID
    const task = tasks.find(t => t.id === taskId);

    if (!task) {
        return res.status(404).json({ message: "Task not found" });
    }

    // Flip the status! If it's false, make it true. If true, make it false.
    task.isCompleted = !task.isCompleted;

    // Send the updated task back to the app
    res.json({ message: "Task updated", task });
});

// 6. DELETE Route: Remove a task
app.delete('/tasks/:id', (req, res) => {
    // Grab the ID from the URL
    const taskId = parseInt(req.params.id); 
    
    // Create a new list that includes every task EXCEPT the one we want to delete
    tasks = tasks.filter(t => t.id !== taskId);

    // Send a success message back to the app
    res.json({ message: "Task deleted successfully" });
});


// 5. Keep the server listening
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});