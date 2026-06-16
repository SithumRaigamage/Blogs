# SITHUM OS: Deployment & CMS Guide

SITHUM OS is a blazing-fast, statically generated Astro application. It is specifically designed to be hosted entirely for free on **GitHub Pages**, while utilizing **Sveltia CMS** to allow you to write and edit posts directly in your web browser.

Here is the step-by-step guide to deploying your OS to the world.

---

## Step 1: Push Code to GitHub

First, you need to establish this project as a fresh GitHub repository.
1. Open GitHub and create a new repository (e.g., `sithumraigamage/sithumos`).
2. Open your terminal in this project's root folder:
   ```bash
   git init
   git add .
   git commit -m "Initialize SITHUM OS"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```

---

## Step 2: Configure The Content Manager (CMS)

Before the CMS can securely talk to your Github Repo to save your files, you need to give it the exact repository name.

1. Open `public/admin/config.yml` inside your code editor.
2. Find the `backend` section at the very top.
3. Replace the placeholder `repo` with your actual GitHub username and repository name.
   ```yaml
   backend:
     name: github
     repo: sithumraigamage/sithumos # <-- Change this line!
     branch: main
     base_url: https://sveltia-cms.net
   ```
4. Commit and push this single change.

---

## Step 3: Enable GitHub Actions

SITHUM OS already contains the perfect deployment script at `.github/workflows/deploy.yml`. You just need to tell GitHub to use it.

1. Go to your repository on **GitHub.com**.
2. Click the **⚙️ Settings** tab at the top.
3. In the left sidebar, click **Pages**.
4. Under the **"Build and deployment"** section, change the "Source" dropdown from *Deploy from a branch* to **GitHub Actions**.

The second you do this, GitHub will automatically boot a server, run `npm run build`, and deploy your site identically to how you view it locally. Under the `Actions` tab at the top of GitHub, you can watch the build progress. 

When it finishes, your site is permanently live!

---

## Step 4: Writing Posts (The Fun Part)

Because SITHUM OS does not use a database to persist data, we utilize a Git-based headless CMS. Operations happen strictly through JSON files.

1. Go to your live URL and append `/admin` (e.g., `https://sithumraigamage.github.io/sithumos/admin`).
2. You will see a beautiful login screen. Choose **"Login with GitHub"**.
3. Sveltia CMS will authenticate you and open up your editor dashboard.
4. You can now click "New Blog" or "New TIL". 
5. The CMS will show you actual text constraints for your `Problem`, `Approach`, `Trade-offs`, and `Thinking Notes` completely dynamically without touching a single line of backend-code.
6. When you hit **Publish**, Sveltia instantly commits a brand new `[title].json` file directly to your GitHub `main` branch. 
7. GitHub Actions instantly detects the commit, rebuilds the Astro application, and exactly 60 seconds later, your brand new deep-knowledge article is live on the internet!
