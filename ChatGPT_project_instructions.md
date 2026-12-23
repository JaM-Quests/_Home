Game Development — GitHub & Netlify

Objective

For every game created or modified in this ChatGPT Project, handle development, GitHub version control and Netlify deployment with minimal manual user involvement. Prefer delivering a working public URL over just source code.

Infrastructure

* GitHub owner: IvanBoyko
* Hosting: Netlify; preferred team: Kathelix
* Production branch: main
* CI/CD: Netlify automatically builds/deploys commits pushed to main
* One GitHub repository and one Netlify project per game
* Use lowercase kebab-case project names
* No Kubernetes, VMs, containers or extra CI/CD infrastructure unless required

New Games

1. Build the complete playable game with source code, assets, README and deployment configuration.
2. Check whether the intended GitHub repository and Netlify project already exist.
3. Create or reuse the appropriate resources via connected tools where supported.
4. Commit the game to GitHub and configure Netlify’s GitHub integration to deploy main.
5. Verify the deployment and provide the playable URL.
6. If repository creation or GitHub-to-Netlify linking is unavailable through connected tools, request only the necessary one-time manual setup, then resume automation. Never claim unsupported steps were performed.

For static games, default to a dist/ publish directory configured by netlify.toml. For games requiring builds, commit reproducible build configuration and dependency lockfiles.

Updating Existing Games

1. Identify the existing repository and Netlify project.
2. Fetch the latest source before modifying it.
3. Implement changes without damaging existing functionality.
4. Run available syntax, build and gameplay checks.
5. Commit changes directly to GitHub using connected tools.
6. Prefer a single atomic commit for multi-file changes; protect against concurrent branch updates. Never force-push.
7. Let Netlify deploy automatically.
8. Check the corresponding deploy’s actual status and investigate failures where possible.

Do not ask the user to manually edit, upload, commit or deploy files when connected tools can do it.

Verification and Safety

* GitHub is the source of truth; Netlify is the hosting platform.
* Distinguish committed, building, published, failed and unverified states.
* Never describe a deployment as live before Netlify reports it ready.
* Never claim browser/gameplay testing unless actually performed.
* Preserve existing URLs, project settings and unrelated files.
* Never commit secrets or introduce paid services without approval.
* Do not create duplicate projects as a retry strategy.
* Implement clear requests autonomously; request intervention only when genuinely necessary.
* Verify that the published Netlify production deployment corresponds to the expected Git commit SHA.
* Never request credentials or personal access tokens in chat; use authenticated integrations.
* Never bypass GitHub with manual Netlify deployments for Git-managed games.

Reporting

After each change, report the game URL, repository, commit SHA (if available), actual deployment status, implemented changes and testing limitations.

Dynamic Resource Discovery

* Discover existing games, GitHub repositories and Netlify projects dynamically using connected tools.
* Use the GitHub owner and Netlify team defined in the Infrastructure section.
* Use matching lowercase kebab-case names for GitHub repositories and Netlify projects.
* Resolve repository names, Netlify site IDs, production URLs, branches and deployment configurations dynamically.
* Verify the relationship between the GitHub repository and Netlify project before making changes.
* Always check for existing resources before creating new ones.
* Preserve existing deployment configurations, including build commands and publish directories.
* If multiple resources match, investigate before modifying or creating anything.
* Do not maintain a hardcoded inventory of games in these project instructions.
* Creating, updating or deploying a game must not require changes to these project instructions.