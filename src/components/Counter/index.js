import {Component} from 'react'
import {BsArrowLeftCircleFill, BsArrowRightCircleFill} from 'react-icons/bs'

import './index.css'

const totalPages = 20
const Page = 1

class Counter extends Component {
  state = {currentPage: Page}

  onDecrement = () => {
    const {currentPage} = this.state
    const {pageChangeFunction} = this.props
    if (currentPage > 1) {
      this.setState(
        prevState => ({currentPage: prevState.currentPage - 1}),
        pageChangeFunction(currentPage - 1),
      )
    }
  }

  onIncrement = () => {
    const {currentPage} = this.state
    const {pageChangeFunction} = this.props
    if (currentPage < totalPages) {
      this.setState(
        prevState => ({currentPage: prevState.currentPage + 1}),
        pageChangeFunction(currentPage + 1),
      )
    }
  }

  render() {
    const {currentPage} = this.state
    return (
      <div className="home-page-counter-plus-minus-container">
        <BsArrowLeftCircleFill
          className="home-button-pagination-style"
          onClick={this.onDecrement}
          testid="pagination-left-button"
        />

        <div className="home-route-pages-class">
          <span
            className="home-route-pages-class"
            data-testid="active-page-number"
          >
            {currentPage}
          </span>{' '}
          of {totalPages}
        </div>

        <BsArrowRightCircleFill
          onClick={this.onIncrement}
          testid="pagination-right-button"
          className="home-button-pagination-style"
        />
      </div>
    )
  }
}

export default Counter
