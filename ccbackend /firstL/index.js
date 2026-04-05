require("dotenv").config();

const express = require("express");
const app = express();

const port = 4000;

const githubData = {
  login: "agayushh",
  id: 126490041,
  node_id: "U_kgDOB4oVuQ",
  avatar_url: "https://avatars.githubusercontent.com/u/126490041?v=4",
  gravatar_id: "",
  url: "https://api.github.com/users/agayushh",
  html_url: "https://github.com/agayushh",
  followers_url: "https://api.github.com/users/agayushh/followers",
  following_url: "https://api.github.com/users/agayushh/following{/other_user}",
  gists_url: "https://api.github.com/users/agayushh/gists{/gist_id}",
  starred_url: "https://api.github.com/users/agayushh/starred{/owner}{/repo}",
  subscriptions_url: "https://api.github.com/users/agayushh/subscriptions",
  organizations_url: "https://api.github.com/users/agayushh/orgs",
  repos_url: "https://api.github.com/users/agayushh/repos",
  events_url: "https://api.github.com/users/agayushh/events{/privacy}",
  received_events_url: "https://api.github.com/users/agayushh/received_events",
  type: "User",
  user_view_type: "public",
  site_admin: false,
  name: "Ayush Goyal",
  company: null,
  blog: "",
  location: null,
  email: null,
  hireable: null,
  bio: null,
  twitter_username: null,
  public_repos: 29,
  public_gists: 0,
  followers: 11,
  following: 13,
  created_at: "2023-02-27T14:33:39Z",
  updated_at: "2025-05-25T12:33:43Z",
};

app.get("/", (req, res) => {
  res.send("hello world");
});

app.get("/twitter", (req, res) => {
  res.send("agayushh");
});
app.get("/login", (req, res) => {
  res.send("<h1>please login at my portfolio</h1>");
});
app.get("/youtube", (req, res) => {
  res.send("<h2>Ayush Goyal</h2>");
});
app.get("/github", (req, res) => {
  res.json(githubData);
});

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`);
});
