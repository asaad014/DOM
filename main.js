const loadUsers = async () => {
  let tbody = document.querySelector("#users tbody");
  let baseUrl = "https://jsonplaceholder.typicode.com";

  try {
    const [users, posts, comments, albums, photos, todos] = await Promise.all([
      fetch(`${baseUrl}/users`).then((res) => res.json()),
      fetch(`${baseUrl}/posts`).then((res) => res.json()),
      fetch(`${baseUrl}/comments`).then((res) => res.json()),
      fetch(`${baseUrl}/albums`).then((res) => res.json()),
      fetch(`${baseUrl}/photos`).then((res) => res.json()),
      fetch(`${baseUrl}/todos`).then((res) => res.json()),
    ]);

    const postCount = {};
    posts.forEach((element) => {
      let userId = element.userId;

      if (postCount[userId]) {
        postCount[userId] = postCount[userId] + 1;
      } else {
        postCount[userId] = 1;
      }
    });

    const postToUser = {};
    posts.forEach((p) => (postToUser[p.id] = p.userId));
    //
    const commentCounts = {};
    comments.forEach((element) => {
      const uLd = postToUser[element.postId];

      if (commentCounts[uLd]) {
        commentCounts[uLd] = commentCounts[uLd] + 1;
      } else {
        commentCounts[uLd] = 1;
      }
    });

    const albumsCount = {};
    albums.forEach((element) => {
      let userId = element.userId;

      if (albumsCount[userId]) {
        albumsCount[userId] = albumsCount[userId] + 1;
      } else {
        albumsCount[userId] = 1;
      }
    });

    const albumToUser = {};
    albums.forEach((a) => (albumToUser[a.id] = a.userId));
    //
    const photosCount = {};
    photos.forEach((element) => {
      const uLd = albumToUser[element.albumId];

      if (photosCount[uLd]) {
        photosCount[uLd] = photosCount[uLd] + 1;
      } else {
        photosCount[uLd] = 1;
      }
    });

    const toDosCommplete = {};
    todos.forEach((element) => {
      let userId = element.userId;

      if (element.completed === true) {
        if (toDosCommplete[userId]) {
          toDosCommplete[userId] = toDosCommplete[userId] + 1;
        } else {
          toDosCommplete[userId] = 1;
        }
      }
    });

    const toDosUnCommplete = {};
    todos.forEach((element) => {
      let userId = element.userId;

      if (element.completed === false) {
        if (toDosUnCommplete[userId]) {
          toDosUnCommplete[userId] = toDosUnCommplete[userId] + 1;
        } else {
          toDosUnCommplete[userId] = 1;
        }
      }
    });

    //

    const rows = users
      .map((user) => {
  
        const pCount = postCount[user.id] || 0;
        const cCount = commentCounts[user.id] || 0;
        const aCount = albumsCount[user.id] || 0;
        const phCount = photosCount[user.id] || 0;
        const doneTodos = toDosCommplete[user.id] || 0;
        const pendingTodos = toDosUnCommplete[user.id] || 0;

        return `
      <tr>
        <td>${user.id}</td>
        <td>${user.name}</td>
        <td>${pCount} </td>
        <td>${cCount}</td>
        <td>${aCount} </td>
       <td>${phCount} </td>
        <td>${doneTodos}  </d>
        <td> ${pendingTodos} </td>
      </tr>
    `;
      })
      .join("");

    tbody.innerHTML = rows;
  } catch (err) {
    console.log(err);
  }

  new DataTable("#users");
};

loadUsers();
