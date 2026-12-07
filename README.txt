FOLDERS
  index.html          redirects to home/index.html
  home/index.html     main page (links to ../signup/signup.html)
  signup/signup.html  sign-up page (links back to ../home/index.html)
  css/style.css, js/main.js  shared by both pages
  assets/images, assets/videos  put your media here

REPLACING PLACEHOLDERS
  Any <div class="ph" data-label="..."></div> is a placeholder. Put media inside it:
    <div class="ph"><img src="../assets/images/photo.jpg" alt="Describe the photo"></div>
    <div class="ph"><video src="../assets/videos/intro.mp4" controls></video></div>
  The image/video fills the box automatically.
  Logo: replace <span class="logo-ph">LOGO</span> in both headers with an <img>.

COLORS (css/style.css, top): --maroon, --gold. Change them there to restyle everything.
