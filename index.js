const express = require('express');
const bodyParser = require('body-parser');

let users = [
  { id: 1, name: 'Carmela', email: 'mela@gmail.com', age: 25, salary: 25000 },
  { id: 2, name: 'Joseph', email: 'joey@yahoo.com', age: 30, salary: 45000 },
  { id: 3, name: 'James', email: 'james@msn.com', age: 28, salary: 28000 },
  { id: 4, name: 'John', email: 'john@gmail.com', age: 40, salary: 46000 },
  { id: 5, name: 'Frank', email: 'frank@yahoo.com', age: 35, salary: 40000 },
  { id: 6, name: 'Alex', email: 'alex@msn.com', age: 21, salary: 33000 },
];

const app1 = express();
app1.get('/api/users', (req, res) => res.json(users));
app1.listen(3001, () => console.log('http://localhost:3001/api/users'));

const app2 = express();
app2.get('/api/users/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find((u) => u.id === id);
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }
  res.json(user);
});
app2.listen(3002, () => console.log('http://localhost:3002/api/users/1'));

const app3 = express();
app3.get('/api/users', (req, res) => {
  let result = users;
  if (req.query.name)
    result = result.filter(
      (u) => u.name.toLowerCase() === req.query.name.toLowerCase()
    );
  if (req.query.age)
    result = result.filter((u) => u.age === parseInt(req.query.age));
  result.length
    ? res.json(result)
    : res.status(404).json({ message: 'No matching users found' });
});
app3.listen(3003, () =>
  console.log('http://localhost:3003/api/users?name=John')
);

const app4 = express();
app4.use(bodyParser.json(), express.urlencoded({ extended: true }));
app4.post('/api/users', (req, res) => {
  const newUser = {
    id: users.length + 1,
    ...req.body,
    age: parseInt(req.body.age),
    salary: parseInt(req.body.salary),
  };
  users.push(newUser);
  res.status(201).json(users);
});
app4.get('/api/users', (req, res) => res.json(users));
app4.get('/add', (req, res) => {
  res.send(`
    <h2>Add New User</h2>
    <form method="POST" action="/api/users">
      <input name="name" placeholder="Name" required><br><br>
      <input name="email" placeholder="Email" required><br><br>
      <input name="age" type="number" placeholder="Age" required><br><br>
      <input name="salary" type="number" placeholder="Salary" required><br><br>
      <button type="submit">Add User</button>
    </form>
    <p><a href="/api/users">View Users</a></p>
  `);
});
app4.listen(3004, () => console.log('http://localhost:3004/add'));

const app5 = express();
app5.use(bodyParser.json(), express.urlencoded({ extended: true }));
app5.delete('/api/users/:id', (req, res) => {
  const i = users.findIndex((u) => u.id === parseInt(req.params.id));
  if (i === -1) return res.status(404).json({ message: 'User not found' });
  const d = users.splice(i, 1)[0];
  res.json({
    message: `User with ID ${d.id} deleted`,
    deletedUser: d,
    remainingUsers: users,
  });
});
app5.get('/delete', (req, res) => {
  res.send(`
    <h2>Delete User</h2>
    <form method="POST" action="/delete-user">
      <input name="id" type="number" placeholder="User ID" required><br><br>
      <button type="submit">Delete User</button>
    </form>
    <p><a href="/api/users">View Users</a></p>
  `);
});
app5.post('/delete-user', (req, res) => {
  const i = users.findIndex((u) => u.id === parseInt(req.body.id));
  if (i === -1)
    return res.send(`<p>User not found. <a href="/delete">Try again</a></p>`);
  const d = users.splice(i, 1)[0];
  res.send(
    `<p>User deleted.</p><pre>${JSON.stringify(
      d,
      null,
      2
    )}</pre><p><a href="/api/users">View Users</a></p>`
  );
});
app5.get('/api/users', (req, res) => res.json(users));
app5.listen(3005, () => console.log('http://localhost:3005/delete'));
