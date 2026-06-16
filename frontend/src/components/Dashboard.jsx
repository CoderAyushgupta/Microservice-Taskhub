import React, { useEffect, useState } from 'react';
import { apibaseurl, callApi } from '../lib';

const Dashboard = ({ token, logout }) => {
    const [totalTasks, setTotalTasks] = useState(0);
    const [completedTasks, setCompletedTasks] = useState(0);
    const [pendingTasks, setPendingTasks] = useState(0);
    const [inProgressTasks, setInProgressTasks] = useState(0);

    useEffect(() => {
        callApi("GET", apibaseurl + "/taskservice/getalltasks/1/100", null, null, loadTasks, token);
    }, []);

    function loadTasks(res) {
        if (res.code != 200) return;
        const tasks = res.tasks;
        setTotalTasks(tasks.length);
        setCompletedTasks(tasks.filter(t => t.status == 2).length);
        setPendingTasks(tasks.filter(t => t.status == 0).length);
        setInProgressTasks(tasks.filter(t => t.status == 1).length);
    }

    return (
        <div style={{ padding: '30px' }}>
            <h2 style={{ marginBottom: '30px', color: '#1a237e' }}>Dashboard</h2>
            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>

                <div style={{ background: '#1565c0', color: 'white', borderRadius: '12px', padding: '25px', minWidth: '180px', textAlign: 'center' }}>
                    <div style={{ fontSize: '40px', fontWeight: 'bold' }}>{totalTasks}</div>
                    <div style={{ fontSize: '16px', marginTop: '8px' }}>Total Tasks</div>
                </div>

                <div style={{ background: '#f57f17', color: 'white', borderRadius: '12px', padding: '25px', minWidth: '180px', textAlign: 'center' }}>
                    <div style={{ fontSize: '40px', fontWeight: 'bold' }}>{pendingTasks}</div>
                    <div style={{ fontSize: '16px', marginTop: '8px' }}>Pending</div>
                </div>

                <div style={{ background: '#6a1b9a', color: 'white', borderRadius: '12px', padding: '25px', minWidth: '180px', textAlign: 'center' }}>
                    <div style={{ fontSize: '40px', fontWeight: 'bold' }}>{inProgressTasks}</div>
                    <div style={{ fontSize: '16px', marginTop: '8px' }}>In Progress</div>
                </div>

                <div style={{ background: '#2e7d32', color: 'white', borderRadius: '12px', padding: '25px', minWidth: '180px', textAlign: 'center' }}>
                    <div style={{ fontSize: '40px', fontWeight: 'bold' }}>{completedTasks}</div>
                    <div style={{ fontSize: '16px', marginTop: '8px' }}>Completed</div>
                </div>

            </div>
        </div>
    );
}

export default Dashboard;