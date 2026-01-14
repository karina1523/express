import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());


let users = ['Ali', 'Vali', 'Abbos'];


app.get('/api/users', (req, res) => {
    res.send(users)
    });

app.post('/users', (req, res) => {
    const { name } = req.body;
    
    if (!name || name.trim() === '') {
        return res.status(400).json({ error: 'Name required' });
    }

    const trimmedName = name.trim();

    if (trimmedName.length < 3) {
        return res.status(400).json({ error: 'Min 3 chars' });
    }

    if (users.includes(trimmedName)) {
        return res.status(400).json({ error: 'Already exists' });
    }

    users.push(trimmedName);
    
    res.render('index', {
        users: users,
        message: `${trimmedName} qo'shildi`,
        error: null
    });
});

app.post('/api/users', (req, res) => {
    const { name } = req.body;
    
    if (!name || name.trim() === '') {
        return res.status(400).json({ error: 'Name required' });
    }

    const trimmedName = name.trim();

    if (trimmedName.length < 3) {
        return res.status(400).json({ error: 'Min 3 chars' });
    }

    if (users.includes(trimmedName)) {
        return res.status(400).json({ error: 'Already exists' });
    }

    users.push(trimmedName);
    
    res.status(201).json({ 
        success: true, 
        message: `${trimmedName} qo'shildi`,
        users: users 
    });
});

app.listen(4200, () => {
    console.log("Server is running on http://localhost:4200");
});
