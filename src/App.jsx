import { useState, useEffect } from "react";
import Footer from "./components/Footer.jsx";
import Navigation from "./components/Navigation.jsx";
import Header from "./components/Header.jsx";

function App() {
  const [posts, setPosts] = useState();
  // Stock Market API
  const api = "http://localhost:3000/api/data";

  // Fetch API Data
  useEffect(() => {
    fetch(api)
      .then((response) => response.json())
      .then((data) => {
        setPosts(data);
      })
      .catch((err) => {
        console.log(err.message);
      });
  }, []);

  // display API Data
  const showPosts = (post) => {
    if (post) {
      return post.map((item, i) => (
        <div key={i} className="api-data">
          <div>
            <span>{item.id}</span> {item.title}
          </div>
          <div>{item.body}</div>
        </div>
      ));
    }
  };

  return (
    <>
      <div id="container">
        <Header />
        <Navigation />
        <main>
          <h3>API Stock Data:</h3>
          {posts ? showPosts(posts) : "Loading..."}
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App
