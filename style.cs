* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: "Segoe UI", sans-serif;
}

body {
    background: #121212;
    color: #f5f5f5;
    display: flex;
    justify-content: center;
    padding: 40px;
}

.app {
    background: #1e1e1e;
    width: 100%;
    max-width: 520px;
    padding: 25px;
    border-radius: 16px;
    box-shadow: 0 15px 40px rgba(0,0,0,0.6);
}

h1 {
    text-align: center;
    margin-bottom: 20px;
}

/* TASK CREATOR */

.task-creator {
    background: linear-gradient(145deg, #1f1f1f, #161616);
    padding: 18px;
    border-radius: 16px;
    box-shadow: 0 20px 50px rgba(0,0,0,0.6);
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-bottom: 20px;
}

.field {
    display: flex;
    align-items: center;
    gap: 10px;
    background: #2a2a2a;
    padding: 12px;
    border-radius: 10px;
}

.field input {
    background: none;
    border: none;
    outline: none;
    color: #fff;
    width: 100%;
}

/* PRIORITY */

.priority-picker {
    display: flex;
    gap: 8px;
}

.priority-picker button {
    flex: 1;
    border: none;
    padding: 8px;
    border-radius: 20px;
    opacity: 0.6;
    cursor: pointer;
    transition: 0.3s;
}

.priority-picker button.active {
    opacity: 1;
    transform: scale(1.05);
}

.low { background: #2e7d32; color: #fff; }
.medium { background: #f9a825; color: #000; }
.high { background: #c62828; color: #fff; }

/* ADD */

.add-btn {
    background: linear-gradient(135deg, #4cafef, #2196f3);
    border: none;
    padding: 12px;
    border-radius: 12px;
    font-size: 16px;
    cursor: pointer;
}

/* FILTER + SORT */

.top-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 15px;
}

.filters button {
    background: #2b2b2b;
    border: none;
    color: #fff;
    padding: 7px 10px;
    border-radius: 6px;
    cursor: pointer;
    margin-right: 5px;
}

.filters button.active {
    background: #4cafef;
    color: #000;
}

/* SORT DROPDOWN */

.sort {
    position: relative;
}

#sortBtn {
    background: #2b2b2b;
    border: none;
    color: #fff;
    padding: 7px 12px;
    border-radius: 6px;
    cursor: pointer;
}

.sort-menu {
    position: absolute;
    right: 0;
    top: 40px;
    background: #2b2b2b;
    border-radius: 10px;
    overflow: hidden;
    display: none;
    box-shadow: 0 10px 30px rgba(0,0,0,0.5);
}

.sort-menu div {
    padding: 10px 14px;
    cursor: pointer;
    transition: 0.2s;
}

.sort-menu div:hover {
    background: #4cafef;
    color: #000;
}

/* TASK LIST */

#taskList {
    list-style: none;
}

.task {
    background: #2b2b2b;
    padding: 12px;
    border-radius: 10px;
    margin-bottom: 10px;
    display: flex;
    gap: 10px;
}

.task.completed {
    opacity: 0.6;
    text-decoration: line-through;
}

.info {
    flex: 1;
}

.priority.low { color: #81c784; }
.priority.medium { color: #ffb74d; }
.priority.high { color: #e57373; }

.task button {
    background: none;
    border: none;
    cursor: pointer;
}