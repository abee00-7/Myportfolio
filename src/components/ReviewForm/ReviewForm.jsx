


import "./ReviewForm.css";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

function ReviewForm() {

  const form = useRef();

  const [success, setSuccess] = useState(false);

  const sendReview = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
         "service_3xeheik",
        "template_nomtifd",
        form.current,
        "tQQksg8kIXmw_hopP"
      )
      .then(
        () => {

          setSuccess(true);

          setTimeout(() => {
            setSuccess(false);
          }, 4000);

        },
        () => {
          alert("Failed To Send Review");
        }
      );

    e.target.reset();
  };

  return (
    <section className="review-form-section" id="review-form">

      <h1 className="review-form-title">
        Submit Review
      </h1>

      <form
        ref={form}
        onSubmit={sendReview}
        className="review-form"
      >

        <input
          type="text"
          name="user_name"
          placeholder="Your Name"
          required
        />

        <input
          type="email"
          name="user_email"
          placeholder="Your Email"
          required
        />

        <textarea
          name="message"
          placeholder="Write your review..."
          required
        ></textarea>

        <button type="submit">
          Submit Review
        </button>

      </form>

      {success && (
        <div className="success-message">
          ✨ Review Submitted Successfully ✨
        </div>
      )}

    </section>
  );
}

export default ReviewForm;