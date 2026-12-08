
fetch("https://v2.jokeapi.dev/joke/Programming?type=twopart&amp;safe-mode")
  .then(response=> response.json())
  .then(data => {
    console.log("Joke setup:", data.setup);
    console.log("Joke punchline:",data.delivery);
  })
  .catch(error =>{
    console.log("Error fetching joke:", error);
  });
