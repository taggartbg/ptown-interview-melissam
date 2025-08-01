import "./Form.css";

import PropTypes from "prop-types";
import React from "react";
import EmojiPicker from "./EmojiPicker";

// TODO: Wire up input and implement emoji picker
function Form(props) {
  const {
    setFeedback,
    feedbackPlaceholder,
    setPartySize,
    sentiment,
    setSentiment,
  } = props;

  return (
    <div className="form">
      <label className="form-label">Your feedback</label>
      <textarea
        className="form-textarea"
        name="feedback"
        rows="4"
        placeholder={feedbackPlaceholder}
        onChange={setFeedback}
      />

      <label className="form-label">How many in your party?</label>
      <input
        className="form-input"
        type="number"
        name="party"
        placeholder="2"
        onChange={setPartySize}
        min={1}
      />

      <label className="form-label">How was your meal?</label>
      {/* <div className="emoji-picker-container">Add emoji input here</div> */}
      <EmojiPicker sentiment={sentiment} setSentiment={setSentiment} />
    </div>
  );
}

Form.propTypes = {
  feedbackPlaceholder: PropTypes.string,
};

export default Form;
