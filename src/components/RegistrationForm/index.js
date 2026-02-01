// Write your JS code here
import {Component} from 'react'
import './index.css'

class RegistrationForm extends Component {
  state = {
    firstName: '',
    lastName: '',
    showFirstNameError: false,
    showLastNameError: false,
    isSubmitted: false,
  }

  onChangeFirstName = event => {
    this.setState({firstName: event.target.value})
  }

  onChangeLastName = event => {
    this.setState({lastName: event.target.value})
  }

  onBlurFirstName = () => {
    const {firstName} = this.state
    this.setState({showFirstNameError: firstName === ''})
  }

  onBlurLastName = () => {
    const {lastName} = this.state
    this.setState({showLastNameError: lastName === ''})
  }

  onSubmitForm = event => {
    event.preventDefault()
    const {firstName, lastName} = this.state

    const isFirstNameEmpty = firstName === ''
    const isLastNameEmpty = lastName === ''

    if (isFirstNameEmpty || isLastNameEmpty) {
      this.setState({
        showFirstNameError: isFirstNameEmpty,
        showLastNameError: isLastNameEmpty,
      })
    } else {
      this.setState({isSubmitted: true})
    }
  }

  onSubmitAnotherResponse = () => {
    this.setState({
      firstName: '',
      lastName: '',
      showFirstNameError: false,
      showLastNameError: false,
      isSubmitted: false,
    })
  }

  renderRegistrationForm = () => {
    const {
      firstName,
      lastName,
      showFirstNameError,
      showLastNameError,
    } = this.state

    return (
      <form className="form-container" onSubmit={this.onSubmitForm}>
        <h1 className="heading">Registration</h1>

        <div className="input-container">
          <label className="input-label" htmlFor="firstName">
            FIRST NAME
          </label>
          <input
            type="text"
            id="firstName"
            className={`input-field ${showFirstNameError ? 'error-input' : ''}`}
            value={firstName}
            onChange={this.onChangeFirstName}
            onBlur={this.onBlurFirstName}
          />
          {showFirstNameError && <p className="error-message">Required</p>}
        </div>

        <div className="input-container">
          <label className="input-label" htmlFor="lastName">
            LAST NAME
          </label>
          <input
            type="text"
            id="lastName"
            className={`input-field ${showLastNameError ? 'error-input' : ''}`}
            value={lastName}
            onChange={this.onChangeLastName}
            onBlur={this.onBlurLastName}
          />
          {showLastNameError && <p className="error-message">Required</p>}
        </div>

        <button type="submit" className="submit-button">
          Submit
        </button>
      </form>
    )
  }

  renderSuccessView = () => (
    <div className="success-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/success-icon-img.png"
        alt="success"
        className="success-image"
      />
      <p className="success-text">Submitted Successfully</p>
      <button
        type="button"
        className="submit-button"
        onClick={this.onSubmitAnotherResponse}
      >
        Submit Another Response
      </button>
    </div>
  )

  render() {
    const {isSubmitted} = this.state
    return (
      <div className="app-container">
        {isSubmitted ? this.renderSuccessView() : this.renderRegistrationForm()}
      </div>
    )
  }
}

export default RegistrationForm
