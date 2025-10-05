


function getUsersData() {
 

  var inputDOMElement = document.querySelector("input");

  var username = inputDOMElement.value;


  fetch(`https://api.github.com/users/${username}`)
    .then(function(res){
    return res.json();
    })
    
    .then (function(data) {
      console.log(data); // Debugging

      // Extract data
      var  repos_url = data.repos_url;
      var  name = data.name;
      var   bio = data.bio;
      var   userImage = data.avatar_url;

      // Update DOM
      document.querySelector("img").src = userImage;
      document.querySelector("h4").innerText = name;
      document.querySelector("p").innerText = bio || `Lorem ipsum dolor sit amet consectetur adipisicing elit. ipsam facere beatae voluptatum amet consectetur beatae voluptatum amet consectetur`;
   
   fetch(repos_url)
    .then(function(res){
      return res.json();
    })
    .then(function(data){
      console.log(data);

// to extract first ten repositories
   var reposData = data.slice(0,10);

  //  acess all the li's
  var collection_Of_li = document.querySelectorAll("li");

  collection_Of_li.forEach(function(li){
    li.style.color = "red";
    li.innerText = "No Repo's to display";
  });

reposData.forEach(function(repo,index){
 collection_Of_li[index].innerText = repo.html_url;
 collection_Of_li[index].style.color = "green";

});

});

 })
    .catch(error => {
      alert("something went wrong");
      console.error('Fetch error:', error);
    });
}
