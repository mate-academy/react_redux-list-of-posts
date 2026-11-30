import React, { useEffect, useState } from 'react';
import { Loader } from './Loader';
import { NewCommentForm } from './NewCommentForm';
import { Post } from '../types/Post';
import { CommentData } from '../types/Comment';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { loadComments, addComment, deleteComment } from '../app/commentsSlice';

type Props = {
  post?: Post | null;
};

export const PostDetails: React.FC<Props> = ({ post }) => {
  const [visible, setVisible] = useState(false);
  const [isErrorOccurred, setIsErrorOccurred] = useState<boolean>(false);

  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!post) {
      return;
    }

    setVisible(false);
    setIsErrorOccurred(false);
    dispatch(loadComments(post.id));
  }, [post, dispatch]);

  const {
    items: comments,
    loaded,
    hasError,
  } = useAppSelector(state => state.comments);

  if (!post) {
    return (
      <div className="content" data-cy="PostDetails">
        <span data-cy="NoPostSelected">Choose a post</span>
      </div>
    );
  }

  const handleAddComment = async ({ name, email, body }: CommentData) => {
    if (!post) {
      return;
    }

    setIsErrorOccurred(false);

    try {
      await dispatch(
        addComment({
          name,
          email,
          body,
          postId: post.id,
        }),
      ).unwrap();
    } catch {
      setIsErrorOccurred(true);
    }
  };

  const handleDeleteComment = async (commentId: number) => {
    setIsErrorOccurred(false);

    try {
      await dispatch(deleteComment(commentId)).unwrap();
    } catch {
      setIsErrorOccurred(true);
    }
  };

  return (
    <div className="content" data-cy="PostDetails">
      <div className="block">
        <h2 data-cy="PostTitle">{`#${post.id}: ${post.title}`}</h2>

        <p data-cy="PostBody">{post.body}</p>
      </div>

      <div className="block">
        {!loaded && <Loader />}

        {loaded && (Boolean(hasError) || isErrorOccurred) && (
          <div className="notification is-danger" data-cy="CommentsError">
            Something went wrong
          </div>
        )}

        {loaded && !hasError && comments.length === 0 && (
          <p className="title is-4" data-cy="NoCommentsMessage">
            No comments yet
          </p>
        )}

        {loaded && !hasError && comments.length > 0 && (
          <>
            <p className="title is-4">Comments:</p>

            {comments.map(comment => (
              <article
                className="message is-small"
                key={comment.id}
                data-cy="Comment"
              >
                <div className="message-header">
                  <a href={`mailto:${comment.email}`} data-cy="CommentAuthor">
                    {comment.name}
                  </a>

                  <button
                    data-cy="CommentDelete"
                    type="button"
                    className="delete is-small"
                    aria-label="delete"
                    onClick={() => handleDeleteComment(comment.id)}
                  >
                    delete button
                  </button>
                </div>

                <div className="message-body" data-cy="CommentBody">
                  {comment.body}
                </div>
              </article>
            ))}
          </>
        )}

        {loaded && !visible && !hasError && (
          <button
            data-cy="WriteCommentButton"
            type="button"
            className="button is-link"
            onClick={() => setVisible(true)}
          >
            Write a comment
          </button>
        )}

        {loaded && visible && <NewCommentForm onSubmit={handleAddComment} />}
      </div>
    </div>
  );
};
