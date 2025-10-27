# USER AUTH DEMO

This repository contains a small demo project with a Python `app.py` and a React app in the `user-auth-demo/` folder.

Quick setup and push instructions

1) Initialize git and make first commit (already run in this workspace by the helper script):

   git init
   git add .
   git commit -m "Initial commit"

2) Create a GitHub repository (choose one):

- Using GitHub web UI: create a new repo on https://github.com/new. Do NOT initialize with README (we already have one).
- Using GitHub CLI (if installed and authenticated):

   gh repo create <OWNER/REPO> --public --source . --remote origin --push

3) Or, after creating the remote in the web UI, add it and push from PowerShell:

   git remote add origin https://github.com/<YOUR_USER>/<YOUR_REPO>.git
   git branch -M main
   git push -u origin main

Notes
- If your git commit fails due to missing user.name/user.email, run:

   git config user.name "Your Name"
   git config user.email "you@example.com"

- The `user-auth-demo/` folder is a Node/React project; run `npm install` inside it to install dependencies.
