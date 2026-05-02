const express = require("express");
const cors = require("cors");
const logger = require("../logging_middleware/logger");

const app = express();
const PORT = process.env.PORT || 5000;

let notifications = [];

app.use(cors());
app.use(express.json());
app.use(logger);

app.get("/", (req, res) => {
    res.json({
        message: "Notification backend is running",
        endpoints: {
            health: "/api/health",
            notifications: "/api/notifications",
        },
    });
});

app.get("/api/health", (req, res) => {
    res.json({
        status: "ok",
        service: "notification_app_be",
        time: new Date().toISOString(),
    });
});

app.get("/api/notifications", (req, res) => {
    res.json({
        count: notifications.length,
        notifications,
    });
});

app.post("/api/notifications", (req, res) => {
    const { title, message } = req.body;

    if (!message || !message.trim()) {
        return res.status(400).json({
            error: "Notification message is required",
        });
    }

    const notification = {
        id: Date.now(),
        title: title && title.trim() ? title.trim() : "New Notification",
        message: message.trim(),
        read: false,
        createdAt: new Date().toISOString(),
    };

    notifications.push(notification);

    res.status(201).json({
        message: "Notification created successfully",
        notification,
    });
});

app.patch("/api/notifications/:id/read", (req, res) => {
    const notification = notifications.find((item) => item.id === Number(req.params.id));

    if (!notification) {
        return res.status(404).json({
            error: "Notification not found",
        });
    }

    notification.read = true;

    res.json({
        message: "Notification marked as read",
        notification,
    });
});

app.delete("/api/notifications/:id", (req, res) => {
    const notificationId = Number(req.params.id);
    const notificationExists = notifications.some((item) => item.id === notificationId);

    if (!notificationExists) {
        return res.status(404).json({
            error: "Notification not found",
        });
    }

    notifications = notifications.filter((item) => item.id !== notificationId);

    res.json({
        message: "Notification deleted successfully",
    });
});

app.delete("/api/notifications", (req, res) => {
    notifications = [];

    res.json({
        message: "All notifications cleared",
    });
});

app.use((req, res) => {
    res.status(404).json({
        error: "Route not found",
    });
});

app.listen(PORT, () => {
    console.log(`Notification backend running at http://localhost:${PORT}`);
});
