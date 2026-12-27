const express = require("express");
const cors = require("cors");
const fs = require("fs/promises");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

const DATA_FILE = path.join(__dirname, "data", "tasks.json");
const FRONTEND_DIRECTORY = path.join(__dirname, "..", "frontend");

const VALID_STATUSES = [
    "not-started",
    "in-progress",
    "completed"
];

// Allow the separate local frontend server to access the API
app.use(cors({
    origin: [
        "http://127.0.0.1:8090",
        "http://localhost:8090"
    ],
    methods: ["GET", "PUT", "OPTIONS"],
    allowedHeaders: ["Content-Type"]
}));

app.use(express.json());

// Serve the TechBridge frontend
app.use(express.static(FRONTEND_DIRECTORY));

// Read tasks from the JSON file
async function readTasks() {
    const fileContent = await fs.readFile(DATA_FILE, "utf8");
    const tasks = JSON.parse(fileContent);

    if (!Array.isArray(tasks)) {
        throw new Error("Task data must be an array.");
    }

    return tasks;
}

// Save tasks to the JSON file
async function saveTasks(tasks) {
    const temporaryFile = `${DATA_FILE}.tmp`;

    await fs.writeFile(
        temporaryFile,
        JSON.stringify(tasks, null, 2),
        "utf8"
    );

    await fs.rename(temporaryFile, DATA_FILE);
}

// API health check
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "TechBridge Task Management API is running.",
        timestamp: new Date().toISOString()
    });
});

// Get all tasks
app.get("/api/tasks", async(req, res) => {
    try {
        const tasks = await readTasks();

        res.status(200).json({
            success: true,
            count: tasks.length,
            data: tasks
        });
    } catch (error) {
        console.error("Error retrieving tasks:", error);

        res.status(500).json({
            success: false,
            message: "Unable to retrieve tasks."
        });
    }
});

// Get one task by ID
app.get("/api/tasks/:id", async(req, res) => {
    try {
        const taskId = Number(req.params.id);

        if (!Number.isInteger(taskId) || taskId < 1) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid task ID."
            });
        }

        const tasks = await readTasks();

        const task = tasks.find(
            (item) => item.id === taskId
        );

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found."
            });
        }

        res.status(200).json({
            success: true,
            data: task
        });
    } catch (error) {
        console.error("Error retrieving task:", error);

        res.status(500).json({
            success: false,
            message: "Unable to retrieve the requested task."
        });
    }
});

// Update a task's status
app.put("/api/tasks/:id", async(req, res) => {
    try {
        const taskId = Number(req.params.id);
        const { status } = req.body || {};

        if (!Number.isInteger(taskId) || taskId < 1) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid task ID."
            });
        }

        if (!VALID_STATUSES.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid status. Use not-started, in-progress or completed."
            });
        }

        const tasks = await readTasks();

        const taskIndex = tasks.findIndex(
            (item) => item.id === taskId
        );

        if (taskIndex === -1) {
            return res.status(404).json({
                success: false,
                message: "Task not found."
            });
        }

        tasks[taskIndex].status = status;

        await saveTasks(tasks);

        res.status(200).json({
            success: true,
            message: "Task status updated successfully.",
            data: tasks[taskIndex]
        });
    } catch (error) {
        console.error("Error updating task:", error);

        res.status(500).json({
            success: false,
            message: "Unable to update task status."
        });
    }
});

// Handle unknown API routes
app.use("/api", (req, res) => {
    res.status(404).json({
        success: false,
        message: "API endpoint not found."
    });
});

// Handle invalid JSON and other errors
app.use((error, req, res, next) => {
    if (res.headersSent) {
        return next(error);
    }

    if (error instanceof SyntaxError && error.status === 400) {
        return res.status(400).json({
            success: false,
            message: "Invalid JSON request body."
        });
    }

    console.error("Server error:", error);

    res.status(500).json({
        success: false,
        message: "An unexpected server error occurred."
    });
});

// Start server
app.listen(PORT, () => {
    console.log("--------------------------------------");
    console.log(" TechBridge Task Management Server");
    console.log("--------------------------------------");
    console.log(`Server running: http://localhost:${PORT}`);
    console.log(`Dashboard: http://localhost:${PORT}/dashboard.html`);
    console.log(`Frontend: http://localhost:${PORT}/`);
    console.log(`All tasks: http://localhost:${PORT}/api/tasks`);
    console.log(`Health check: http://localhost:${PORT}/api/health`);
    console.log("--------------------------------------");
});