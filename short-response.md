# Short Response Questions

Answer each question below in your own words. Aim for 3–5 sentences per answer. Be specific — use the exact terms and concepts from the lesson.

Your responses will be evaluated out of 6 points. You can earn 3 points for writing quality and 3 points for the accuracy and precision of the technical content.

---

## Question 1: Server Basics

What does it mean for a server to be "listening"? In your answer, explain the roles of **host**, **port**, and **localhost**

**Your answer here**:

--- When a server is listening is means that it is awaiting with an open socket for a connection request from a host or port directions. The role of a **host** is a machine that ensures to tell where the code is living on that network. The role of the **port** is to tell where to send the requested service to. The role of the **localhost** is your computer personal network.

## Question 2: req and res

In the callback passed to `http.createServer((req, res) => { ... })`, what are `req` and `res`? Give at least one example of a property or method from each, and explain what it does.

**Your answer here**:

--- `req` is the request from the client, and `res` is the response that will be returned back to that client. One example of a `req` method is GET, which strictly receives resources(data) from the server. `res` method is `res.end`  which  stops the response and sends the code back. 

## Question 3: Routing

What is **routing** in the context of a server, and how do you implement it using `node:http`? Why is it important to use `return` after calling `res.end()`?

**Your answer here**:

**routing** in the context of a server, is a pathway or roadmap that the data in a server will be serving to the client based off the initial request. To implement it using `node:http` you use the req.method and req.url, while putting them as if statements to check the behavior of the requests. 
It is important to use `return` after calling `res.end()` because it concludes the code sends a response using the res.end. This prevents the code from continuing to read the rest of the code of other handlers which could cause an error.
