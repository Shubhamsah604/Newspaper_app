import React from 'react'


const Navbar = () => {

  return (
    <div>
      <nav className="navbar fixed-top navbar-expand-lg navbar-dark bg-dark">
        <div className="container-fluid">
          <a className="navbar-brand" href="/">News Fast</a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNavDropdown">
            <ul className="navbar-nav">
              <li className="nav-item"><a className="nav-link active" aria-current="page" href="/">Home</a></li>
              <li className="nav-item"><a className="nav-link" href="/business">Business</a></li>
              <li className="nav-item"><a className="nav-link" href="/entertainment">Entertainment</a></li>
              <li className="nav-item"><a className="nav-link" href="/general">General</a></li>
              <li className="nav-item"><a className="nav-link" href="/health">Health</a></li>
              <li className="nav-item"><a className="nav-link" href="/science">Science</a></li>
              <li className="nav-item"><a className="nav-link" href="/sports">Sports</a></li>
              <li className="nav-item"><a className="nav-link" href="/technology">Technology</a></li>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  )
}

export default Navbar
