
const { BookStore } = require("./bookStore.js");
const express = require("express");
const bookStoreInstance = BookStore();
const app = express();

const PORT = '1234';

app.get("/", (req, res) => {
    res.status(200).send("Hello, World!");
})

app.get("/api/v1/books", (req, res) => {
    const allBooks = bookStoreInstance.getAllBooks();
    if(!allBooks)
    {
        res.status.json({
            error: true,
            message : "Books fetched successfully!"
        });
        return;
    }
    res.status(200).json({
        success: true,
        allBooks : allBooks
    })
})

app.listen(PORT, () => {
    console.log("Listening at port", PORT);
    console.log(`http://localhost:${PORT}`);
})