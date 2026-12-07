
const express = require("express");
const app = express();
const port = process.env.PORT || 3000;

app.use(express.static("frontend"));
app.use(express.json());

const users = [
    {
        "id": 1,
        "name": "JOHN DOE",
        "image": "john.png",
        "gender": "MALE"
    },
    {
        "id": 2,
        "name": "JANE DOE",
        "image": "jane.png",
        "gender": "FEMALE"
    }
];

var newId = 3;

app.get("/api/users", function(req, res) {
    if (users.length == 0) {
        return res.status(200).json({
            "message": "0 users found"
        });
    }
    res.status(200).json(users);
});


// RANDOM USER API
app.get("/api/users/randomuser", function(req, res) {

    if (users.length == 0) {
        return res.status(404).json({
            "message": "No users found"
        });
    }

    // Random value between 0 and length - 1
    const Rindex = Math.floor(Math.random() * users.length);

    return res.status(200).json(users[Rindex]);
});


function findIndex(id) {
    for (var i = 0; i < users.length; i++) {
        if (users[i].id == id)
            return i;
    }
    return -1;
}


// GET USER BY ID
app.get("/api/users/:id", function(req, res) {
    var id = Number(req.params.id);
    var index = findIndex(id);

    if (index == -1) {
        return res.status(404).json({
            "message": "user not found"
        });
    }

    return res.status(200).json(users[index]);
});


// CREATE USER
app.post("/api/users", function(req, res) {

    if (!req.body.name) {
        return res.status(400).json({
            "message": "name is required"
        });
    }

    if (!req.body.gender) {
        return res.status(400).json({
            "message": "gender is required"
        });
    }

    if (!req.body.image) {
        return res.status(400).json({
            "message": "image is required"
        });
    }

    const newUser = {
        "id": newId++,
        "name": req.body.name,
        "gender": req.body.gender,
        "image": req.body.image
    };

    users.push(newUser);

    return res.status(201).json({
        "message": "User Created Successfully",
        "newUser": newUser
    });
});


// UPDATE USER
app.patch("/api/users/:id", function(req, res) {

    var id = Number(req.params.id);
    var index = findIndex(id);

    if (index == -1) {
        return res.status(404).json({
            "message": "User not found!"
        });
    }

    if (req.body.name) {
        users[index].name = req.body.name;
    }

    if (req.body.gender) {
        users[index].gender = req.body.gender;
    }

    if (req.body.image) {
        users[index].image = req.body.image;
    }

    return res.status(200).json({
        "message": "User updated Successfully",
        "Updated": users[index]
    });
});


// DELETE USER
app.delete("/api/users/:id", function(req, res) {

    var id = Number(req.params.id);
    var index = findIndex(id);

    if (index == -1) {
        return res.status(404).json({
            "message": "User not found!"
        });
    }

    var deletedUser = users[index];

    users.splice(index, 1);

    return res.status(200).json({
        "message": "User deleted Successfully",
        "Deleted": deletedUser
    });
});


app.listen(port, function() {
    console.log("Server is running on port: http://localhost:" + port);
});
