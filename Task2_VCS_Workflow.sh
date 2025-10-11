#!/bin/bash
# Task 2: Git Version Control Demonstration
# Author: Omojevwe  Emmanuel
# Description: Demonstrates initializing, committing, and pushing a project using Git.

# Step 1: Initialize Git repository
git init

# Step 2: Configure user information
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# Step 3: Create sample project files
echo "<!DOCTYPE html><html><body><h1>Task 2 VCS Example</h1></body></html>" > index.html
echo "node_modules/" > .gitignore
echo "# Task 2 - Git Demo" > README.md

# Step 4: Stage and commit changes
git add .
git commit -m "Initial commit - Added HTML, .gitignore, and README"

# Step 5: Link remote repository and push
git remote add origin https://github.com/username/Task2_VCS_Workflow.git
git branch -M main
git push -u origin main

# Step 6: Inspect commit objects (optional)
git log --oneline
git cat-file -p HEAD
