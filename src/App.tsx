function App() {
  return (
    <main className="app-shell">
      <section className="content">
        <p className="eyebrow">Simple Web Component Example</p>
        <h1>User card in React</h1>
        <p className="description">
          The custom element receives <code>name</code> and <code>email</code>{" "}
          as attributes. React also passes a normal <code>onClick</code>{" "}
          handler.
        </p>

        <div className="card-wrapper">
          <user-card
            name="Ada Lovelace"
            email="ada@example.com"
            onClick={() => console.log("User card clicked")}
          />
        </div>
      </section>
    </main>
  );
}

export default App;
