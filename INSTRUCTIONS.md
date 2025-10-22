# How to Push Your Project to GitHub

Here is a step-by-step guide to get your project from Firebase Studio into your own GitHub repository.

## Prerequisites

*   You have a GitHub account.
*   You have `git` installed on your local machine.

## Steps

1.  **Create a New Repository on GitHub**
    *   Go to [github.com](https://github.com) and log in.
    *   Click the `+` icon in the top-right corner and select **New repository**.
    *   Give your repository a name (e.g., `ielts-prep-ai`).
    *   You can add a description if you like.
    *   **IMPORTANT**: Do **not** initialize the repository with a `README`, `.gitignore`, or `license` file, as your project already contains these.
    *   Click **Create repository**.

2.  **Initialize Git and Push Your Code**
    *   On the next page, GitHub will show you a section titled "...or push an existing repository from the command line". Copy the commands from there. They will look like this (use the ones from your own repository page):

    ```bash
    git init -b main
    git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY_NAME.git
    git add .
    git commit -m "Initial commit from Firebase Studio"
    git push -u origin main
    ```

    *   Open a terminal or command prompt on your local machine.
    *   Navigate to your project's root directory.
    *   Paste and run those commands one by one.

That's it! Your project code will be uploaded to your GitHub repository.
