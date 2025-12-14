const express = require('express');
const router = express.Router();


let users = [
    {
        firstName: "John",
        lastName: "wick",
        email:"johnwick@gamil.com",
        DOB:"22-01-1990",
    },
    {
        firstName: "John",
        lastName: "smith",
        email:"johnsmith@gamil.com",
        DOB:"21-07-1983",
    },
    {
        firstName: "Joyal",
        lastName: "white",
        email:"joyalwhite@gamil.com",
        DOB:"21-03-1989",
    },
];

// GET request: Retrieve all users
router.get("/", (req, res) => {
    res.send(JSON.stringify({ users }, null, 4));
});

// GET by specific ID request: Retrieve a single user with email ID
router.get("/:email", (req, res) => {
    const email = req.params.email; 
    const user = users.filter(u => u.email === email); 

    if (user.length > 0) {
        res.json(user[0]); 
    } else {
        res.status(404).json({ message: "Utilisateur non trouvé" });
    }
});



// POST request: Create a new user
router.post("/", (req, res) => {
    const { firstName, lastName, email, DOB } = req.query;

    if (!firstName || !lastName || !email || !DOB) {
        return res.status(400).json({ message: "Tous les champs sont requis" });
    }

    const newUser = { firstName, lastName, email, DOB };
    users.push(newUser);

    res.status(201).json(newUser);
});


// PUT request: Update the details of a user by email ID
// PUT request: Update the details of a user by email ID
router.put("/:email", (req, res) => {
    const email = req.params.email;
    let filtered_users = users.filter(user => user.email === email);

    if (filtered_users.length > 0) {
        let filtered_user = filtered_users[0];

        // Met à jour chaque attribut si fourni dans les paramètres de requête
        const { firstName, lastName, DOB } = req.query;
        if (firstName) filtered_user.firstName = firstName;
        if (lastName) filtered_user.lastName = lastName;
        if (DOB) filtered_user.DOB = DOB;

        // Remplace l'ancien utilisateur par le nouvel utilisateur mis à jour
        users = users.filter(user => user.email !== email);
        users.push(filtered_user);

        res.send(`User with the email ${email} updated.`);
    } else {
        res.status(404).send("Unable to find user!");
    }
});



// DELETE request: Delete a user by email ID
router.delete("/:email", (req, res) => {
    const email = req.params.email;

    // Supprime l'utilisateur correspondant à l'email
    users = users.filter(user => user.email !== email);

    res.send(`User with the email ${email} deleted.`);
});

router.get("/lastName/:lastName", (req, res) => {
    // Extract the lastName parameter from the request URL
    const lastName = req.params.lastName;
    // Filter the users array to find users whose lastName matches the extracted lastName parameter
    let filtered_lastname = users.filter((user) => user.lastName === lastName);
    // Send the filtered_lastname array as the response to the client
    res.send(filtered_lastname);
});

// Function to convert a date string in the format "dd-mm-yyyy" to a Date object
function getDateFromString(strDate) {
    let [dd, mm, yyyy] = strDate.split('-');
    return new Date(yyyy + "/" + mm + "/" + dd);
}

// Define a route handler for GET requests to the "/sort" endpoint
router.get("/sort", (req, res) => {
    // Sort the users array by DOB in ascending order
    let sorted_users = users.sort(function(a, b) {
        let d1 = getDateFromString(a.DOB);
        let d2 = getDateFromString(b.DOB);
        return d1 - d2;
    });
    // Send the sorted_users array as the response to the client
    res.send(sorted_users);
});
module.exports=router;
