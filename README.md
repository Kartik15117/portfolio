# Kartik’s portfolio

Use Node 22 and npm. Run `npm ci`, then `npm run dev`. Run `npm run lint` and `npm run build` before deployment. Serve the contents of dist at the site root or a repository subdirectory. Use `npm run preview` to check the build locally.

The original React, Vite, TypeScript, Tailwind, Framer Motion and Lucide stack is retained. Fonts are served locally. The default theme is dark. Theme selection persists in local storage.

## Maintenance

- Edit src/data/profile.ts for profile links and optional stats. Each stat needs a verified label, source URL and update date. The GitHub repository count comes from GitHub's public user endpoint and disappears on failure.
- For each project, add images as [filename, descriptive caption] pairs in src/data/projects.ts. Place the files in public/projects. Set github and demo only for working HTTPS links. Keep health disclaimers. No certificate files were supplied.
- The contact form posts to Web3Forms. The public access key in Contact.tsx routes submissions to the associated inbox. Keep private credentials out of the app.
- The PDF at public/resume/Kartik_Resume.pdf is public, including its phone number. Review before deployment. 
- Check direct links such as /#about and /#projects on mobile and desktop. Use Tab and Escape with the menu and each dialog. Test with reduced motion and GitHub requests blocked.

## Project evidence

CareerMind uses app.py, ai_model.py and database.py in https://github.com/Kartik15117/AI-Career-Planning-System. The feature overview is image-3.png from that repository. The hero photo and CareerMind landing screenshot are original files from the uploaded portfolio.

The original internship project and résumé web app share https://github.com/Kartik15117/heart-disease-prediction. Its README references INTERNSHIP_PROJECT. The site describes the internship model in Experience and the web app once in Projects without assigning all web development to the internship. Reviewed main.py and 1_Heart.py for implementation details. These projects were reviewed statically, not run or benchmarked.

## Publish

For GitHub Pages, commit the extracted source, including .github/workflows/pages.yml, with package.json in the repository root. In Settings → Pages, choose GitHub Actions. Open Actions → Publish portfolio → Run workflow on the default branch. This is a manual release. Repeat it after updating the site. The deployment job returns the published address.

For Vercel or Netlify, import the repository as a Vite app with Node 22, build command `npm run build`, and output directory `dist`. No environment variables are needed. For a static upload use the contents of dist, including index.html. Use HTTP or HTTPS to view the build.
