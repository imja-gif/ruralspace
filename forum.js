// GitHub Pages serves the reference library. Discussion uses the existing shared database.
function forumView() {
  const forum = new URL('https://rural-space-fieldguide.tidyaphid16.chatgpt.site/');
  forum.hash = location.hash;
  location.replace(forum.href);
}
