const form = document.getElementById('postForm');
const status = document.getElementById('status');
const responseData = document.getElementById('responseData');

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const userId = document.getElementById('userId').value;
  const title = document.getElementById('title').value;
  const body = document.getElementById('body').value;

  const postData = {
    userId: Number(userId),
    title,
    body,
  };

  fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(postData),
  })
  .then(res => res.json())
  .then(data => {
    console.log(data);
    status.innerText = 'Пост добавлен!';
    form.reset();

    responseData.innerHTML = `
      <h3>Ответ:</h3>
      <p><strong>ID:</strong> ${data.id}</p>
      <p><strong>Title:</strong> ${data.title}</p>
      <p><strong>Body:</strong> ${data.body}</p>
    `;
  })
  .catch(error => {
    console.error(error);
    status.innerText = 'Ошибка при добавлении поста';
  });
});
