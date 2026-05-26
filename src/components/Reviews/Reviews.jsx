import "./Reviews.css";

import { FaStar } from "react-icons/fa";

function Reviews() {
  return (
    <section className="reviews" id="reviews">

      <h1 className="reviews-title">
        Reviews
      </h1>

      <div className="reviews-container">

        <div className="review-card">

          <div className="stars">
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
          </div>

          <p>
            Amazing full-stack developer with modern UI skills
            and strong MERN stack knowledge.
          </p>

          <h3>— Aswini Narayanan</h3>

        </div>

        <div className="review-card">

          <div className="stars">
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
          </div>

          <p>
            Professional developer with excellent frontend
            creativity and responsive web design experience.
          </p>

          <h3>— Kiran PK</h3>

        </div>

        <div className="review-card">

          <div className="stars">
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
          </div>

          <p>
            Strong project architecture skills with good backend
            understanding and clean implementation.
          </p>

          <h3>— Karthik PK</h3>

        </div>

        <div className="review-card">

          <div className="stars">
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
          </div>

          <p>
            Excellent MERN stack developer with attractive UI
            building skills and good problem solving ability.
          </p>

          <h3>— Athul GK</h3>

        </div>

      </div>

    </section>
  );
}

export default Reviews;