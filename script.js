// Run when page is loaded
$(document).ready(function () {
  // Simple hover effect: change background color smoothly
  $(".card").hover(
    function () {
      $(this).css("background-color", "#eef2ff");
    },
    function () {
      $(this).css("background-color", "#f9fafb");
    }
  );

  // Show a one-time welcome message
  if (!sessionStorage.getItem("seenWelcome")) {
    alert("Welcome to my Resume & Bio-data website!");
    sessionStorage.setItem("seenWelcome", "yes");
  }
});