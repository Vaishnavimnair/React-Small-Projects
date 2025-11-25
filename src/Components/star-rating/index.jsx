import { act, useState } from "react"
import { FaStar } from "react-icons/fa"
import './styles.css';


export default function StarRating({noOfStars=5}) {
    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);

    function handleClick(currentindex) {
        setRating(currentindex);
    }

    function handleMouseMove(currentindex) {
        setHover(currentindex);
    }
    function handleMouseLeave() {
        setHover(rating);
    }
    return (
        <div className="star-rating">
            {
                [...Array(noOfStars)].map((_, i) => {
                    const index = i + 1;
                    return (<FaStar
                        key={index}
                        className={index <= (hover || rating) ? "active" : "inactive"}
                        onClick={() => handleClick(index)}
                        onMouseOver={() => handleMouseMove(index)}
                        onMouseLeave={() => handleMouseLeave()}
                        size={40}
                    />);
                })
            }
        </div>
    )
}