function App({ keycloak, authenticated }) {
  const login = () => {
    keycloak.login();
  };

  const logout = () => {
    keycloak.logout({
      redirectUri: window.location.origin,
    });
  };

  if (!authenticated) {
    return (
      <div style={{ padding: 40 }}>
        <h1>React + Keycloak SSO</h1>
        <button onClick={login}>Login with Keycloak</button>
      </div>
    );
  }

  return (
    <div style={{ padding: 40 }}>
      <h1>Welcome 🎉</h1>

      <p>
        <b>Username:</b> {keycloak.tokenParsed.preferred_username}
      </p>

      <p>
        <b>Email:</b> {keycloak.tokenParsed.email}
      </p>

      <pre style={{ background: "#eee", padding: 12 }}>
        {JSON.stringify(keycloak.tokenParsed, null, 2)}
      </pre>

      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default App;
