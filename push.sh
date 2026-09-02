#!/bin/bash
cd "c:\Users\Dharshan\Desktop\New Folder\semantic-portfolio"
echo "Current directory:"
pwd
echo ""
echo "Git status:"
git status
echo ""
echo "Git remotes:"
git remote -v
echo ""
echo "Pushing to GitHub..."
git push -u origin main
echo "Push completed!"
