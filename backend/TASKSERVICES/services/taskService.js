import Tasks from "../models/task.js";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const SECRETE_KEY = process.env.SECRETE_KEY;

export async function createTask(data, token) {
    let response;
    try {
        const payload = jwt.verify(token, SECRETE_KEY);
        data.createdby = payload.crid;
        await Tasks.create(data);
        response = { code: 200, message: "New task has been created" };
    } catch(e) {
        response = { code: 500, message: e.message };
    }
    return response;
}

export async function getAllTasks(page, size, token) {
    let response;
    try {
        const payload = jwt.verify(token, SECRETE_KEY);
        const skip = (page - 1) * size;
        const tasks = await Tasks.find({ createdby: payload.crid })
            .skip(skip).limit(size).sort({ createdat: -1 });
        const total = await Tasks.countDocuments({ createdby: payload.crid });
        response = { code: 200, tasks, page, size, totalpages: Math.ceil(total / size) };
    } catch(e) {
        response = { code: 500, message: e.message };
    }
    return response;
}

export async function getTaskById(id, token) {
    let response;
    try {
        jwt.verify(token, SECRETE_KEY);
        const task = await Tasks.findById(id);
        response = { code: 200, task };
    } catch(e) {
        response = { code: 500, message: e.message };
    }
    return response;
}

export async function updateTask(id, data, token) {
    let response;
    try {
        jwt.verify(token, SECRETE_KEY);
        await Tasks.findByIdAndUpdate(id, data);
        response = { code: 200, message: "Task has been updated" };
    } catch(e) {
        response = { code: 500, message: e.message };
    }
    return response;
}

export async function deleteTask(id, token) {
    let response;
    try {
        jwt.verify(token, SECRETE_KEY);
        await Tasks.findByIdAndDelete(id);
        response = { code: 200, message: "Task has been deleted" };
    } catch(e) {
        response = { code: 500, message: e.message };
    }
    return response;
}