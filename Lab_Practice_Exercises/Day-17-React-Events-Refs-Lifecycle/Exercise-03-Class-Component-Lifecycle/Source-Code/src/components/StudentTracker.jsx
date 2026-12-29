import React from 'react';

class StudentTracker extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      attendance: 1,
    };
  }

  componentDidMount() {
    const message = `componentDidMount(): StudentTracker mounted for ${this.props.studentName}.`;
    console.log(message);
    this.props.onLog('MOUNT', message);
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.attendance !== this.state.attendance) {
      const message = `componentDidUpdate(): attendance changed from ${prevState.attendance} to ${this.state.attendance}.`;
      console.log(message);
      this.props.onLog('UPDATE', message);
    }
    if (prevProps.studentName !== this.props.studentName) {
      const message = `componentDidUpdate(): student changed from ${prevProps.studentName} to ${this.props.studentName}.`;
      console.log(message);
      this.props.onLog('UPDATE', message);
    }
  }

  componentWillUnmount() {
    const message = `componentWillUnmount(): cleaning up StudentTracker for ${this.props.studentName}.`;
    console.log(message);
    this.props.onLog('UNMOUNT', message);
  }

  handleMarkPresent = () => {
    this.setState((prevState) => ({ attendance: prevState.attendance + 1 }));
  };

  render() {
    return (
      <div className="tracker-box">
        <h3>StudentTracker (Class Component)</h3>
        <p className="muted">
          Currently tracking: <strong>{this.props.studentName}</strong>
        </p>
        <div className="attendance-readout">
          Sessions Attended: <strong>{this.state.attendance}</strong>
        </div>
        <button type="button" className="btn btn-primary" onClick={this.handleMarkPresent}>
          Mark Present (+1)
        </button>
      </div>
    );
  }
}

export default StudentTracker;
