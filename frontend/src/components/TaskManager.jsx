import React, { useEffect, useState } from 'react';
import { apibaseurl, callApi } from '../lib';

const TaskManager = ({ token, logout }) => {
    const [tasks, setTasks] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        title: '', description: '', assignedto: '', 
        priority: 0, deadline: '', status: 0
    });
    const [editId, setEditId] = useState(null);

    useEffect(() => {
        loadTasks(1);
    }, []);

    function loadTasks(p) {
        callApi("GET", apibaseurl + "/taskservice/getalltasks/" + p + "/10", null, null, (res) => {
            if (res.code != 200) return;
            setTasks(res.tasks);
            setPage(p);
            setTotalPages(res.totalpages);
        }, token);
    }

    function handleChange(e) {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    }

    function saveTask() {
        if (editId) {
            callApi("PUT", apibaseurl + "/taskservice/updatetask/" + editId, formData, null, (res) => {
                if (res.code == 200) { setShowForm(false); loadTasks(page); }
            }, token);
        } else {
            callApi("POST", apibaseurl + "/taskservice/createtask", formData, null, (res) => {
                if (res.code == 200) { setShowForm(false); loadTasks(1); }
            }, token);
        }
    }

    function editTask(task) {
        setFormData({
            title: task.title, description: task.description,
            assignedto: task.assignedto, priority: task.priority,
            deadline: task.deadline, status: task.status
        });
        setEditId(task._id);
        setShowForm(true);
    }

    function deleteTask(id) {
        if (!window.confirm("Delete this task?")) return;
        callApi("DELETE", apibaseurl + "/taskservice/deletetask/" + id, null, null, (res) => {
            if (res.code == 200) loadTasks(page);
        }, token);
    }

    const statusLabel = { 0: "Pending", 1: "In Progress", 2: "Completed" };
    const priorityLabel = { 0: "Low", 1: "Medium", 2: "High" };

    return (
        <div style={{ padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2 style={{ color: '#1a237e' }}>Task Manager</h2>
                <button onClick={() => { setFormData({ title: '', description: '', assignedto: '', priority: 0, deadline: '', status: 0 }); setEditId(null); setShowForm(true); }}
                    style={{ background: '#1565c0', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '8px', cursor: 'pointer' }}>
                    + New Task
                </button>
            </div>

            {showForm && (
                <div style={{ background: '#f5f5f5', padding: '20px', borderRadius: '10px', marginBottom: '20px' }}>
                    <h3>{editId ? 'Edit Task' : 'Create Task'}</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '10px' }}>
                        <input name="title" placeholder="Title" value={formData.title} onChange={handleChange}
                            style={{ padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }} />
                        <input name="assignedto" placeholder="Assigned To (User ID)" value={formData.assignedto} onChange={handleChange}
                            style={{ padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }} />
                        <input name="description" placeholder="Description" value={formData.description} onChange={handleChange}
                            style={{ padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }} />
                        <input name="deadline" placeholder="Deadline (DD/MM/YYYY)" value={formData.deadline} onChange={handleChange}
                            style={{ padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }} />
                        <select name="priority" value={formData.priority} onChange={handleChange}
                            style={{ padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }}>
                            <option value={0}>Low Priority</option>
                            <option value={1}>Medium Priority</option>
                            <option value={2}>High Priority</option>
                        </select>
                        <select name="status" value={formData.status} onChange={handleChange}
                            style={{ padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }}>
                            <option value={0}>Pending</option>
                            <option value={1}>In Progress</option>
                            <option value={2}>Completed</option>
                        </select>
                    </div>
                    <div style={{ marginTop: '10px', display: 'flex', gap: '10px' }}>
                        <button onClick={saveTask}
                            style={{ background: '#2e7d32', color: 'white', border: 'none', padding: '8px 20px', borderRadius: '6px', cursor: 'pointer' }}>
                            Save
                        </button>
                        <button onClick={() => setShowForm(false)}
                            style={{ background: '#c62828', color: 'white', border: 'none', padding: '8px 20px', borderRadius: '6px', cursor: 'pointer' }}>
                            Cancel
                        </button>
                    </div>
                </div>
            )}

            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr style={{ background: '#1565c0', color: 'white' }}>
                        <th style={{ padding: '10px', textAlign: 'left' }}>Title</th>
                        <th style={{ padding: '10px', textAlign: 'left' }}>Description</th>
                        <th style={{ padding: '10px', textAlign: 'left' }}>Priority</th>
                        <th style={{ padding: '10px', textAlign: 'left' }}>Deadline</th>
                        <th style={{ padding: '10px', textAlign: 'left' }}>Status</th>
                        <th style={{ padding: '10px', textAlign: 'left' }}>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {tasks.length == 0 ? (
                        <tr><td colSpan="6" style={{ textAlign: 'center', padding: '20px', color: '#888' }}>No tasks found</td></tr>
                    ) : (
                        tasks.map((task) => (
                            <tr key={task._id} style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '10px' }}>{task.title}</td>
                                <td style={{ padding: '10px' }}>{task.description}</td>
                                <td style={{ padding: '10px' }}>{priorityLabel[task.priority]}</td>
                                <td style={{ padding: '10px' }}>{task.deadline}</td>
                                <td style={{ padding: '10px' }}>{statusLabel[task.status]}</td>
                                <td style={{ padding: '10px', display: 'flex', gap: '8px' }}>
                                    <button onClick={() => editTask(task)}
                                        style={{ background: '#f57f17', color: 'white', border: 'none', padding: '5px 12px', borderRadius: '5px', cursor: 'pointer' }}>
                                        Edit
                                    </button>
                                    <button onClick={() => deleteTask(task._id)}
                                        style={{ background: '#c62828', color: 'white', border: 'none', padding: '5px 12px', borderRadius: '5px', cursor: 'pointer' }}>
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>

            {totalPages > 1 && (
                <div style={{ marginTop: '15px', display: 'flex', gap: '8px' }}>
                    {Array.from({ length: totalPages }, (_, i) => (
                        <button key={i} onClick={() => loadTasks(i + 1)}
                            style={{ background: page == i + 1 ? '#1565c0' : '#e0e0e0', color: page == i + 1 ? 'white' : 'black', border: 'none', padding: '5px 12px', borderRadius: '5px', cursor: 'pointer' }}>
                            {i + 1}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

export default TaskManager;