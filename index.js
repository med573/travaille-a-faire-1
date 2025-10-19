const express =require('express');
const app = express();
const port = 4000;
app.use(express.json());
 const users = [ 
        { id: 1, name: 'med' },
        { id: 2, name: 'asma' },
        { id: 3, name: 'saif' }
    ];

export getAllUsers (req, res) => {
  
res.json(users);
  
};
 export createUser  (req, res) => {
  const newUser = req.body;
  res.send('User created' );


  
};
