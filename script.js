const btn = document.getElementById("submit-btn");

const getPosts = () => {
  return fetch('jsonplaceholder.typicode.com/posts')
    .then(response => response.json())
    .then(json => {
      return json.posts;
    })
    .catch(error => {
      console.error(error);
    });
};





const createMarkup = function createMarkup(data) {
  const markup = 
    `<ul id="listItem-${data.name}">
      <li>UserId: ${data.userid}</li>
      <li>Id: ${data.id}</li>
      <li>Title: ${data.title}</li>
      <li>Body: ${data.body}</li>

    </ul>`;
    return markup;
};
 document.getElementById("submit-btn").addEventListener("click", getPosts); 
// function defineLists() {}
// function joinHtml(items) {
//   let joinedHtml = "";
//   Object.keys(items).forEach(key => {
//     joinedHtml += items[key];
//   });
//   return joinedHtml
// }

// function joinHtml(items) {
//   let joinedHtml = "";
//   Object.keys(items).forEach(key => {
//     joinedHtml += items[key];
//   });
//   return joinedHtml
// }

// const content = document.getElementById("content");
// // Create the markup with the data values in the right place.
// const items = defineLists();// Our helper function to join the HTML strings
// const rawHtml = joinHtml(items);// We are only interacting once directly with the DOM
// content.insertAdjacentHTML("beforeend", rawHtml)