const BASE_URL = "https://jsonplaceholder.typicode.com";

const city = "Jakarta";
const street = "Jl Kebon Jeruk";

export const getUsers = async () => {
  try {
    const response = await fetch(`${BASE_URL}/users`);
    const users = await response.json();
    return users.map((user) => ({
      name: user.name,
      email: user.email,
      city,
      street,
    }));
  } catch (error) {
    console.error("[Services] Gagal mengambil data:", error.message);
    throw error;
  }
};

export const getPosts = async () => {
  try {
    const response = await fetch(`${BASE_URL}/posts`);

    if (!response.ok) {
      throw new Error(`HTTP error ${response.status} - ${response.statusText}`);
    }

    const posts = await response.json();

    return posts.map((post) => ({
      id: post.id,
      title: post.title,
      body: post.body,
    }));
  } catch (error) {
    console.error("[Services] Gagal mengambil data posts:", error.message);
    throw error;
  }
};
