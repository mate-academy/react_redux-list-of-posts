import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { Post } from '../types/Post';
import { Comment, CommentData } from '../types/Comment';
import { Loader } from './Loader';
import { NewCommentForm } from './NewCommentForm';

import {
  addComment,
  clearComments,
  initComments,
  removeComment,
  selectComments,
  selectCommentsLoaded,
  selectCommentsError,
} from '../features/comments/commentsSlice';

type Props = {
  post: Post;
};

export const PostDetails: React.FC<Props> = ({ post }) => {
  const dispatch = useAppDispatch();

  const comments = useAppSelector(selectComments);
  const loaded = useAppSelector(selectCommentsLoaded);
  const hasError = useAppSelector(selectCommentsError);

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(false);
    dispatch(clearComments());
    dispatch(initComments(post.id));
  }, [post.id, dispatch]);

  const handleAddComment = async (data: CommentData) => {
    try {
      await dispatch(
        addComment({
          ...data,
          postId: post.id,
        }),
      ).unwrap();
    } catch {
      // Error is handled by Redux.
    }
  };

  const handleDeleteComment = (commentId: number) => {
    dispatch(removeComment(commentId));
  };

  return (
    <div data-cy="PostDetails">
      <p className="title">Post #{post.id}</p>

      <p className="subtitle" data-cy="PostTitle">
        #{post.id}: {post.title}
      </p>

      <p data-cy="PostBody">{post.body}</p>

      <div className="block">
        <p className="title is-5">Comments:</p>

        {!loaded && <Loader />}

        {loaded && hasError && (
          <div className="notification is-danger" data-cy="CommentsError">
            Something went wrong!
          </div>
        )}

        {loaded && !hasError && comments.length === 0 && (
          <p data-cy="NoCommentsMessage">No comments yet</p>
        )}

        {loaded && !hasError && comments.length > 0 && (
          <div data-cy="CommentsList">
            {comments.map((comment: Comment) => (
              <article
                key={comment.id}
                className="message is-small"
                data-cy="Comment"
              >
                <div className="message-header">
                  <a href={`mailto:${comment.email}`} data-cy="CommentAuthor">
                    {comment.name}
                  </a>

                  <button
                    type="button"
                    className="delete"
                    aria-label="delete"
                    data-cy="CommentDelete"
                    onClick={() => handleDeleteComment(comment.id)}
                  />
                </div>

                <div className="message-body" data-cy="CommentBody">
                  {comment.body}
                </div>
              </article>
            ))}
          </div>
        )}

        {loaded && !hasError && (
          <>
            {!visible && (
              <button
                type="button"
                className="button is-link"
                data-cy="WriteCommentButton"
                onClick={() => setVisible(true)}
              >
                Write a comment
              </button>
            )}

            {visible && <NewCommentForm onSubmit={handleAddComment} />}
          </>
        )}
      </div>
    </div>
  );
};
