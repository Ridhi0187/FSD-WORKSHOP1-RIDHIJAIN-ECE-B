# Experiment 10: Version Control and GitHub Submission
**Aim:** Initialize Git, create README and .gitignore, commit the project and push to GitHub.

## Commands (run from the root project folder)
```bash
git init
git branch -M main
git add .
git commit -m "Initial FSD Workshop-I experiments"
git remote add origin https://github.com/YOUR-USERNAME/FSD-Workshop-I-Experiments.git
git push -u origin main
```
For each next experiment, run:
```bash
git add .
git commit -m "Experiment XX: short description"
git push
```
Create an empty GitHub repository first. Verify `.env` and `node_modules` are not uploaded. If a credential is exposed, revoke/rotate it; deleting it later does not remove it from Git history.
