function Header() {
  return (
    <header className="dashboard-header">
      <div>
        <h1>Overview</h1>
        <p>Welcome back! Here's what's happening with your projects.</p>
      </div>

      <div className="header-actions">
        <button className="header-button">Search</button>
        <button className="header-button">Notifications</button>
        <div className="user-avatar">JM</div>
      </div>
    </header>
  );
}

export default Header;