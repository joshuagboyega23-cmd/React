/* const navbar = (
  <nav>
    <h1>God With Me</h1>
    <ul>
      <li>About</li>
      <li>Pricing</li>
      <li>Contact</li>
    </ul>
  </nav>
);

ReactDOM.render(navbar, document.getElementById("root")); */

/* const page = (
    <div>
        <h1>My awesome website in React</h1>
        <h3>Reasons I Love React</h3>
        <ol>
            <li>It's composable</li>
            <li>It's declarative</li>
            <li>It's actively maintained by skillful people</li>
        </ol>
    </div>
)

ReactDOM.render(page, document.getElementById("root")) */
/* document.getElementById("root").append(JSON.stringify(page)) */

/* function TemporaryName() {
    return (
    <div>
        <img src="image.jpg" width="40px" />
        <h1>Fun facts about React</h1>
        <ul>
            <li>Was first released in 2013</li>
            <li>Was originally created by Jordan Walke</li>
            <li>Has well over 100k stars on GitHub</li>
            <li>Is maintained by Facebook</li>
            <li>Powers thousands of enterprise apps, including mobile apps.</li>
        </ul>
    </div>
)
}
ReactDOM.render(<TemporaryName />, document.getElementById("root")) */


function App (){
    return(
        <div>
            <Header />
            <MainContent />
            <Footer />
        </div>
    )
}
ReactDOM.render(<App />, document.getElementById("root"))