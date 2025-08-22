// server.js

import bodyParser from "body-parser"
import express from "express"
import { v4 as uuid } from "uuid";


const app = express()
const port = 3000

const posts = []

app.use(bodyParser.urlencoded({extended: true}))

app.set("view engine", "ejs")
app.use(express.static("public"))

app.listen(port, () => {
    console.log(`Listening on port ${port}.`)
})

app.get("/", (req, res) => {
    res.render("index.ejs", {posts})
})

app.post("/posts", (req, res) => {
    const newPost = {
        id: uuid(),
        title: req.body.title,
        content: req.body.content
    }
    posts.push(newPost)
    console.log(req.body)
    res.redirect("/")
})

app.post("/delete/:id", (req, res) => {
    const id = req.params.id
    const index = posts.findIndex(p => p.id === id); 
    if (index !== -1) {
      posts.splice(index, 1);
    }
    res.redirect("/")
})

app.get("/posts/:id", (req, res) => {
    const id = req.params.id
    const post = posts.find(p => p.id === id);

    if (post) {
        res.render("post.ejs", {post, id})
    } else {
        res.status(404).send("Post not found!")
    }
})

app.get("/edit/:id", (req, res) => {
    const id = req.params.id
    const post = posts.find(p => p.id === id);

    if (post) {
        res.render("edit.ejs", { post })
    } else {
        res.status(404).send("Post not found!")
    }
})

app.post("/edit/:id", (req, res) => {
    const id = req.params.id;
    const post = posts.find(p => p.id === id);

    if (post) {
        post.title = req.body.title
        post.content = req.body.content
        res.redirect(`/posts/${id}`)
    } else {
        res.status(404).send("Post not found!")
    }
})