document.getElementById("taskForm").addEventListener("submit", function(event) {
    event.preventDefault();
  
    alert("Task wurde gespeichert!");
  
    window.location.href = "../dashboard/dashboard.html";
  });