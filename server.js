const express = require("express");
const app = express();
const cors = require('cors');
app.use(cors());
app.use(express.json());

let tasks = [
    {id:1, title: "ทำรายงานการประชุม", done: false},
    {id:2, title: "ประชุมทีม", done: true}
];

app.get('/tasks', (req, res) =>{
    res.json(tasks);
});

app.post('/task', (req, res) => {
    const newTask = {
        id:tasks.length + 1,
        title : req.body.title,
        done: false
    };
    tasks.push(newTask);
    res.json(newTask);
});

app.put('/task/:id', (req, res) => {
    const taskId = Number(req.params.id);
    const task = tasks.find(t => t.id === taskId);
    if(task) {
        task.done = !task.done;
        res.json(task);
        } else {
                res.send('ไม่พบงานรหัสนี้');
        }
});

app.delete('/task/:id', (req, res) =>{
    const taskId = Number(req.params.id);
    const index = tasks.findIndex(t => t.id === taskId);
    if (index !== -1) {
        tasks.splice(index,1);
        res.send('ลบสำเร็จ');
    } else {
        res.send('ไม่พบงานรหัสนี้');
    }
    });


app.listen(3001, () => {
    console.log('เซิร์ฟเวอร์ทำงานที่ http://localhost:3001');
});