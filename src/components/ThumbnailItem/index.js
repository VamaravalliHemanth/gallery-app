// Write your code here.
import './index.css'

const ThumbnailItem = props => {
  const {imageDetails, id} = props
  return (
    <li className="main-image-container">
      <img src={imageDetails.imageUrl} alt={imageDetails.imageAltText} />
    </li>
  )
}

export default ThumbnailItem
