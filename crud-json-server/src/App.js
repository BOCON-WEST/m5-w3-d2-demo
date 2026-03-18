import React from "react";
import Lists from "./Lists";

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      loading: false,
      alldata: [],
      singledata: {
        title: "",
        author: "",
      },
    };
  }

  getLists = () => {
    this.setState({ loading: true });

    fetch("http://localhost:5000/posts")
      .then((response) => response.json())
      .then((data) => {
        this.setState({ alldata: data, loading: false });
      })
      .catch((error) => {
        console.log(error);
        this.setState({ loading: false });
      });
  };

  render() {
    const content = this.state.loading ? (
      <div>Loading...</div>
    ) : (
      <Lists alldata={this.state.alldata} />
    );

    return (
      <div className="container mt-3">
        <h2>Book List</h2>

        <span className="title-bar">
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={this.getLists}
          >
            Get Books
          </button>
        </span>

        {content}
      </div>
    );
  }
}

export default App;
