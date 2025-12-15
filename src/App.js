import React, { Component } from "react";
import "./App.css";

class App extends Component {
  constructor(props) {
    super(props);
    // Initial state
    this.state = {
      person: {
        fullName: "John Doe",
        bio: "I am a web developer passionate about React.",
        imgSrc: "https://via.placeholder.com/150",
        profession: "Frontend Developer",
      },
      show: false,        // to toggle visibility
      secondsSinceMount: 0, // to track time since mount
    };
  }

  // Lifecycle method: runs after component is mounted
  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState((prevState) => ({
        secondsSinceMount: prevState.secondsSinceMount + 1,
      }));
    }, 1000);
  }

  // Lifecycle method: cleanup interval when component unmounts
  componentWillUnmount() {
    clearInterval(this.interval);
  }

  // Toggle show state
  toggleShow = () => {
    this.setState((prevState) => ({
      show: !prevState.show,
    }));
  };

  render() {
    const { person, show, secondsSinceMount } = this.state;

    return (
      <div className="App" style={{ textAlign: "center", marginTop: "50px" }}>
        <button onClick={this.toggleShow}>
          {show ? "Hide Profile" : "Show Profile"}
        </button>

        {show && (
          <div style={{ marginTop: "20px" }}>
            <h2>{person.fullName}</h2>
            <p>{person.bio}</p>
            <img
              src={person.imgSrc}
              alt={person.fullName}
              style={{ width: "150px", borderRadius: "50%" }}
            />
            <h4>{person.profession}</h4>
          </div>
        )}

        <p style={{ marginTop: "20px" }}>
          Time since component mounted: {secondsSinceMount} seconds
        </p>
      </div>
    );
  }
}

export default App;
