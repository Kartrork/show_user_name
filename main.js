const users = [
    {id: 1, name: "Jonh", age: 21, desc: "Like to drink beer"},
    {id: 2, name: "David", age: 18, desc: "Like to play football"},
    {id: 3, name: "Jackson", age: 25, desc: "He is a singer"},
    {id: 4, name: "Willsmeth", age: 26, desc: "He is a farmer"},
];

const container = document.getElementById("user-container");
users.forEach((user) => {
    const fieldset = document.createElement("fieldset");
    fieldset.innerHTML =`
        <h1>Name: ${user.name} </h1>
        <p>Age: ${user.age} </p>
        <p>Desc: ${user.desc} </p>
    `;
    container.appendChild(fieldset);
});