// we need a list obviously, a place to fill all the incoming brain rot
let posts = [];

const form = document.getElementById('newPostForm');
const postsDiv = document.getElementById('posts');

// a function to stop the page from refreshing on itself using .preventDefault()
form.addEventListener('submit', function (event) {
  event.preventDefault(); // everytime we click on submit it activate our trap card, .preventDefault()

  // get the value added into the box before sumbiting
  const title = document.getElementById('title').value;
  const description = document.getElementById('description').value;
  const postSubreddit = document.getElementById('postSubreddit').value;
  const post = { title, description, postSubreddit, votes: 0 };

  // we push that new dih into our array, btw push put the our new obj into the last index of our array
  posts.push(post);

  // show all posts again
  showPosts();

  // clear the boxes so it comes back to its default setting
  form.reset(); 
});

function showPosts() {
  // clear shi up
  postsDiv.innerHTML = '';

  // show each post in the list
  posts.forEach((post, index) => {
    const div = document.createElement('div');
    div.className = 'post';
    div.innerHTML = `
      <h3>${post.title}</h3>
      <p>${post.postSubreddit}</p>
      <p>${post.description}</p>
      <p>Votes: ${post.votes}</p>
      <button onclick="upvote(${index})"> Upvote</button>
    `;
    postsDiv.appendChild(div);
  });
}


// function to handle upvoting (reddit shi)
function upvote(index) {
  posts[index].votes++;
  showPosts(); // update the screen with the new post that has been added
}
