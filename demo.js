const fs = require('fs');

const message = "Hello World!";

fs.writeFile('message.txt', message, (err) => {
    if (err) {
        console.log("May error");
    } else {
        console.log("File created successfully!");
    }
});
