function addPost(container, post) {
  container.innerHTML += `
    <article class="blog-post row g-4 align-items-center">
      <div class="col-md-5">
        <a href="#">
          <img src="${post.image}" alt="${post.title}" class="blog-img">
        </a>
      </div>
      <div class="col-md-7">
        <h3 class="blog-title"><a href="#">${post.title}</a></h3>
        <div class="blog-meta">
          By <a href="#">${post.author}</a>
          <span class="ms-3">Posted ${post.date}</span>
        </div>
        <p class="blog-excerpt">${post.excerpt}</p>
        <a href="#" class="more-btn">More</a>
      </div>
    </article>
  `;
}

async function loadPosts(selector, url, limit) {
  const container = document.querySelector(selector);

  if (!container) return;

  try {
    const res = await fetch(url);

    if (!res.ok) {
      console.error("Could not load ${url}");
      return;
    }

    const posts = await res.json();
    const list = limit ? posts.slice(0, limit) : posts;
    list.forEach(post => addPost(container, post));
  } catch (error) {
    console.error("Fetch failed for ${url}:", error);
  }
}

loadPosts("#blog-list", "/data/posts.json", 4);