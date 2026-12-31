NEXTWAVE LEGAL INTELLIGENCE — BIOBRIDGE-STYLE WEBSITE UPDATE

Use this package with the EXISTING nextwave-web-design GitHub directory.
Do not create a new repository. The actual PC application is NOT included.

WINDOWS:
1. Extract this ZIP to Downloads (or another folder outside GitHub).
2. Remove only the old "legal-intelligence" folder and "DEPLOY_README" that
   were copied from the earlier standalone premium showcase into the root
   of the website repository. Do not delete src, public, or any site files.
   Keep your original standalone ZIP as a backup if desired.
3. Double-click ADD_TO_NEXTWAVE.bat. It locates
   Documents\GitHub\nextwave-web-design, checks the project, and asks
   before applying the updates. If a different repository path is used,
   type it when prompted. The script requires Node.js.
4. If the check reports a conflict, STOP and ask Claude Code to merge
   the update against current files. Do not overwrite the website.
5. Review the changes in GitHub Desktop. Run npm run build inside the
   website repository and preview the new product page and demo.
6. Commit and push using your existing website deployment process.
   This installer does not automatically deploy or commit.

NEW PRODUCT PAGE:
https://nextwavedigitaldesign.com/software-development/legal-intelligence/

READ-ONLY DEMO:
https://nextwavedigitaldesign.com/demos/legal-intelligence/

The product page follows the same existing Base, PageHead, Shot and Cta
components as your BioBridge page. It appears under Software on the
existing site's header/footer and the Software development flagship listing.
The guided demo opens from the product page and the existing demo component.
All screenshots and metrics are fictional. No interactive PC app, uploads,
live AI, credentials or executable downloads are included.

If using Claude Code: provide this ZIP and ask Claude to run
  node apply-update.mjs "C:\Users\Michael\Documents\GitHub\nextwave-web-design" --check
then run without --check after confirming the merge. The script is intentionally
guarded by matching the site's current structure and refuses to overwrite
different existing product/demo files. After applying, run npm run build
and check the two routes, navigation, mobile layout, video, and other products.
