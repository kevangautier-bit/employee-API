import express from "express";
import cors from "cors";

const app = express();

app.use(cors({ origin: ["http://localhost:5173"] }));

const Employee1 = {
  name: {
   first: "Charlie",
   last: "Thompson",
  },
  email: "charlie.thompson@example.com",
  picture: {
    medium: "https://randomuser.me/api/portraits/med/men/40.jpg",
  },
};
const Employee2 = {
  name: {
   first: "john",
   last: "doe",
  },
  email: "john.doe@example.com",
  picture: {
    medium: "https://randomuser.me/api/portraits/med/men/45.jpg",
  },
};
const Employees = [Employee1, Employee2]

app.get("/api/employees", (req, res) => {

+  res.json({ results: Employees});
});

const port = 3310;

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});