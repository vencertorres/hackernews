import { Link } from "@tanstack/react-router";
import { useState } from "react";
import type { CommentItem } from "../../api/types";
import { timeAgo } from "../../utils/time";
import styles from "./-Comment.module.css";

function Comment({ comment }: { comment: CommentItem }) {
  const [isExpanded, setIsExpanded] = useState(true);

  function toggle() {
    setIsExpanded(!isExpanded);
  }

  if (!comment.author || !comment.text) {
    return null;
  }

  return (
    <article>
      <footer className={styles.meta}>
        <Link to="/user/$id" params={{ id: comment.author }}>
          {comment.author}
        </Link>{" "}
        {timeAgo(comment.created_at_i)}{" "}
        <button type="button" onClick={toggle} className={styles.button}>
          [{isExpanded ? "-" : comment.children.length + " more"}]
        </button>
      </footer>

      {isExpanded && (
        <div>
          <div dangerouslySetInnerHTML={{ __html: comment.text }} />
          <div className={styles.comments}>
            {comment.children.length > 0 && (
              <div>
                {comment.children.map((comment) => (
                  <Comment key={comment.id} comment={comment} />
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </article>
  );
}

export default Comment;
