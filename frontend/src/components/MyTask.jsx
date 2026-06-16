import React, { useEffect, useState } from 'react';
import { apibaseurl, callApi } from '../lib';

const MyTask = ({ token }) => {
    const [tasks, setTasks] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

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

    const statusLabel = { 0: "Pending", 1: "In Progress", 2: "Completed" };
    const priorityLabel = { 0: "Low", 1: "Medium", 2: "High" };
    const statusColor = { 0: "#f57f17", 1: "#6a1b9a", 2: "#2e7d32" };

    return (
        <div style={{ padding: '20px' }}>
            <h2 style={{ color: '#1a237e', marginBottom: '20px' }}>My Tasks</h2>

            {tasks.length == 0 ? (
                <p style={{ color: '#888', textAlign: 'center', marginTop: '50px' }}>No tasks assigned yet.</p>
            ) : (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px' }}>
                    {tasks.map((task) => (
                        <div key={task._id} style={{
                            background: 'white', borderRadius: '10px', padding: '20px',
                            width: '280px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                            borderLeft: `5px solid ${statusColor[task.status]}`
                        }}>
                            <h3 style={{ margin: '0 0 8px 0', color: '#1a237e' }}>{task.title}</h3>
                            <p style={{ margin: '0 0 8px 0', color: '#555', fontSize: '14px' }}>{task.description}</p>
                            <div style={{ fontSize: '13px', color: '#777' }}>
                                <div>📅 Deadline: <b>{task.deadline}</b></div>
                                <div>⚡ Priority: <b>{priorityLabel[task.priority]}</b></div>
                                <div style={{ marginTop: '8px' }}>
                                    <span style={{
                                        background: statusColor[task.status], color: 'white',
                                        padding: '3px 10px', borderRadius: '20px', fontSize: '12px'
                                    }}>
                                        {statusLabel[task.status]}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {totalPages > 1 && (
                <div style={{ marginTop: '20px', display: 'flex', gap: '8px' }}>
                    {Array.from({ length: totalPages }, (_, i) => (
                        <button key={i} onClick={() => loadTasks(i + 1)}
                            style={{
                                background: page == i + 1 ? '#1565c0' : '#e0e0e0',
                                color: page == i + 1 ? 'white' : 'black',
                                border: 'none', padding: '5px 12px', borderRadius: '5px', cursor: 'pointer'
                            }}>
                            {i + 1}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

export default MyTask;