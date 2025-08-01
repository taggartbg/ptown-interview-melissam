function EmojiPicker({ sentiment, setSentiment }) {
  return (
    <div className="preview-emoji">
      <span role="img" aria-label="Review emoji">
        {sentiment}
      </span>
    </div>
  );
}

export default EmojiPicker;
