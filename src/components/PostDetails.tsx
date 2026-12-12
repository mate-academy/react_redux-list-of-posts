import React, { useEffect, useRef, useState } from 'react';

import { Loader } from './Loader';
import { NewCommentForm } from './NewCommentForm';
import { CommentItem } from './CommentItem';

import * as commentsApi from '../api/comments';

import { Post } from '../types/Post';
import { CommentData } from '../types/Comment';
import { useAppDispatch, useAppSelector } from '../app/hooks';

import {
  loadComments,
  addComment,
  removeComment,
  restoreComment,
} from '../features/commentsSlice';

type Props = {
  post: Post;
};

export const PostDetails: React.FC<Props> = ({ post }) => {
  const dispatch = useAppDispatch();

  const {
    items: comments,
    loaded,
    hasError,
  } = useAppSelector(state => state.comments);

  const [visible, setVisible] = useState(false);
  const [deleteError, setDeleteError] = useState(false);

  const activeRef = useRef(false);

  useEffect(() => {
    activeRef.current = true;

    const request = dispatch(loadComments(post.id));

    return () => {
      activeRef.current = false;
      request.abort();
    };
  }, [dispatch, post.id]);

  const handleAddComment = async (data: CommentData) => {
    const newComment = await commentsApi.createComment({
      ...data,
      postId: post.id,
    });

    if (activeRef.current) {
      dispatch(addComment(newComment));
    }
  };

  const handleDeleteComment = async (commentId: number) => {
    const index = comments.findIndex(comment => comment.id === commentId);

    if (index === -1) {
      return;
    }

    const comment = comments[index];

    setDeleteError(false);
    dispatch(removeComment(commentId));

    try {
      await commentsApi.deleteComment(commentId);
    } catch {
      if (activeRef.current) {
        dispatch(restoreComment({ comment, index }));
        setDeleteError(true);
      }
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

        {loaded && hasError && (
          <div className="notification is-danger" data-cy="CommentsError">
            Something went wrong
          </div>
        )}

        {loaded && !hasError && (
          <>
            {comments.length === 0 ? (
              <p className="title is-4" data-cy="NoCommentsMessage">
                No comments yet
              </p>
            ) : (
              <>
                <p className="title is-4">Comments:</p>

                {comments.map(comment => (
                  <CommentItem
                    key={comment.id}
                    comment={comment}
                    onDelete={handleDeleteComment}
                  />
                ))}
              </>
            )}

            {deleteError && (
              <div
                className="notification is-danger"
                data-cy="DeleteCommentError"
              >
                Unable to delete a comment. Please try again.
              </div>
            )}

            {!visible && (
              <button
                data-cy="WriteCommentButton"
                type="button"
                className="button is-link"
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
