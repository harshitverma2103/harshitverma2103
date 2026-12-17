# Publish and maintain the profile

GitHub displays the root README from the public repository whose name matches the username. The existing destination is [harshitverma2103/harshitverma2103](https://github.com/harshitverma2103/harshitverma2103), with `main` as its default branch. [GitHub profile README documentation](https://docs.github.com/en/account-and-profile/how-tos/profile-customization/managing-your-profile-readme)

## 1. Put the files in the existing repository

Run these commands from the local `harshit-github-profile` folder. Use a GitHub account with write access to the destination repository.

```sh
git clone https://github.com/harshitverma2103/harshitverma2103.git ../harshit-profile-repo
git -C ../harshit-profile-repo switch -c animated-profile
cp README.md ../harshit-profile-repo/
cp -R assets scripts docs .github ../harshit-profile-repo/
git -C ../harshit-profile-repo status --short
git -C ../harshit-profile-repo add README.md assets scripts docs .github/workflows/snake.yml
git -C ../harshit-profile-repo commit -m "Design animated GitHub profile"
git -C ../harshit-profile-repo push -u origin animated-profile
```

Open a pull request from `animated-profile` into `main`. Check the rendered README and merge the pull request when ready. The profile uses the root README on the default branch.

## 2. Run and check the contribution workflow

1. Open the profile repository’s **Actions** tab and enable Actions if GitHub prompts you.
2. Select **Refresh contribution graphics**, choose **Run workflow**, and select the default branch.
3. Open the run and confirm that it generates both snake SVGs, renders the activity chart, and completes the publish step. If the generated files match the tracked copies, the publish step exits without a new commit.
4. Visit [the GitHub profile](https://github.com/harshitverma2103) in light and dark mode. Expand **Play the contribution snake** and check that the appropriate image loads. Open the page on a phone and check the project cards and contact link.

The workflow runs daily at 02:23 UTC. Both the cron schedule and the manual run use the default branch. The job uses the repository’s built-in `GITHUB_TOKEN` with `contents: write` to commit three SVGs to the same branch the README reads. A branch rule or repository policy that blocks bot pushes will block the publish step. Check the job log if the assets stay unchanged. GitHub may disable a public repository’s scheduled workflows after 60 days without activity. [Scheduled workflow documentation](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule)

## 3. Update the contents

- Edit `README.md` for experience, featured projects, and contact links. Check project code and workflow files before describing new capabilities.
- Edit `assets/header.svg` and `assets/footer.svg` for the hero and footer. Keep the SVG text alternatives and README alt text aligned with the visible copy.
- The workflow updates `assets/contribution-activity.svg`, `assets/contribution-snake.svg`, and `assets/contribution-snake-dark.svg`. Make chart changes in `scripts/render-activity.py` and snake palette changes in `.github/workflows/snake.yml`.
- The live analytics and badges use GitHub Readme Stats, GitHub Streak Stats, Komarev, and Shields.io. The counter reports badge requests as counted by the provider. The language chart measures repository code volume.
- Technology artwork is stored locally and comes from [Skill Icons](https://github.com/tandpfun/skill-icons) and [Playwright](https://playwright.dev/). The footer adapts a wave from [Capsule Render](https://github.com/kyechan99/capsule-render). The snake animation uses [Platane/snk](https://github.com/Platane/snk).
- If a service returns an error image, check its URL in the README and check the provider. The weekly contribution chart stays available as a repository asset.
