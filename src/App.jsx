function App() {

  return (
    <div style={{ display: "flex", position: "relative", gap: "12em" }}>
      <img src="/はちみつ.svg" alt="背景" style={{ position: "absolute", zIndex: -1 }} />
      <div style={{ flexGrow: 1 }}></div>
      <div style={{ flexGrow: 1, padding: "4em"}}>
        <h1 style={{ fontWeight: 900, fontSize: "4em", color: "#22212F" }}>登録</h1>
      </div>
    </div>
  );
}

export default App;
