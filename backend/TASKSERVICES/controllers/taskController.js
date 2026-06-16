import express from "express";
import * as taskService from '../services/taskService.js';

const router = express.Router();

router.post("/createtask", async (req, res) => {
    res.json(await taskService.createTask(req.body, req.headers["token"]));
});

router.get("/getalltasks/:page/:size", async (req, res) => {
    res.json(await taskService.getAllTasks(
        parseInt(req.params.page),
        parseInt(req.params.size),
        req.headers["token"]
    ));
});

router.get("/gettask/:id", async (req, res) => {
    res.json(await taskService.getTaskById(req.params.id, req.headers["token"]));
});

router.put("/updatetask/:id", async (req, res) => {
    res.json(await taskService.updateTask(req.params.id, req.body, req.headers["token"]));
});

router.delete("/deletetask/:id", async (req, res) => {
    res.json(await taskService.deleteTask(req.params.id, req.headers["token"]));
});

export default router;