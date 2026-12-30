// Step 1: Create a Project Folder
// Open VS Code terminal and execute:
// mkdir graphql-api
// cd graphql-api
// npm init -y


// Step 2: Install Required Packages
// npm install express express-graphql graphql


// Step 3: Create a File
// Create a file named server.js.
// Step 4: Write the Following Code
// const express = require('express');
// const { graphqlHTTP } = require('express-graphql');
// const { buildSchema } = require('graphql');

// const app = express();

// // Create GraphQL Schema
// const schema = buildSchema(`
//     type Query {
//         hello: String
//         student: Student
//     }

//     type Student {
//         id: Int
//         name: String
//         course: String
//     }
// `);

// // Create Resolver
// const root = {
//     hello: () => {
//         return "Hello GraphQL!";
//     },

//     student: () => {
//         return {
//             id: 1,
//             name: "Satya Vikram Singh",
//             course: "B.Tech CSE"
//         };
//     }
// };

// // Setup GraphQL API
// app.use('/graphql', graphqlHTTP({
//     schema: schema,
//     rootValue: root,
//     graphiql: true
// }));

// // Start Server
// app.listen(4000, () => {
//     console.log("Server running at http://localhost:4000/graphql");
// });


// Step 5: Run the Server
// Execute the following command:
// node server.js


// Step 6: Open GraphQL in Browser
// Open the following URL:
// http://localhost:4000/graphql


// Step 7: Test GraphQL Query
// Enter this query in GraphiQL:
// {
//     hello
// }


// Output:
// {
//     "data": {
//         "hello": "Hello GraphQL!"
//     }
// }


// Step 8: Fetch Student Details
// Enter:
// {
//     student {
//         id
//         name
//         course
//     }
// }


// Output:
// {
//     "data": {
//         "student": {
//             "id": 1,
//             "name": "Satya Vikram Singh",
//             "course": "B.Tech CSE"
//         }
//     }
// }