/* eslint-disable @typescript-eslint/indent */
import React, { useEffect } from 'react';
import classNames from 'classnames';

import 'bulma/css/bulma.css';
import '@fortawesome/fontawesome-free/css/all.css';
import './App.scss';

import { PostsList } from './components/PostsList';
import { PostDetails } from './components/PostDetails';
import { UserSelector } from './components/UserSelector';
import { Loader } from './components/Loader';
import { loadUsers } from './app/usersSlice';
import { useAppDispatch, useAppSelector } from './app/hooks';
import { loadPosts } from './app/postsSlice';
import { setPost } from './app/selectedPostSlice';

export const App: React.FC = () => {
  const dispatch = useAppDispatch();

  const { post: selectedPost } = useAppSelector(state => state.selectedPost);
  const { author } = useAppSelector(state => state.author);

  useEffect(() => {
    // we clear the post when an author is changed
    // not to confuse the user
    dispatch(setPost(null));

    if (author) {
      dispatch(loadPosts(author.id));
    }
  }, [author, dispatch]);

  const {
    items: posts,
    loaded: postsLoaded,
    hasError: postsHasError,
  } = useAppSelector(state => state.posts);

  useEffect(() => {
    dispatch(loadUsers());
  }, [dispatch]);

  return (
    <main className="section">
      <div className="container">
        <div className="tile is-ancestor">
          <div className="tile is-parent">
            <div className="tile is-child box is-success">
              <div className="block">
                <UserSelector />
              </div>

              <div className="block" data-cy="MainContent">
                {!author && <p data-cy="NoSelectedUser">No user selected</p>}

                {author && !postsLoaded && <Loader />}

                {author && postsLoaded && postsHasError && (
                  <div
                    className="notification is-danger"
                    data-cy="PostsLoadingError"
                  >
                    Something went wrong!
                  </div>
                )}

                {author &&
                  postsLoaded &&
                  !postsHasError &&
                  posts.length === 0 && (
                    <div
                      className="notification is-warning"
                      data-cy="NoPostsYet"
                    >
                      No posts yet
                    </div>
                  )}
                {author &&
                  postsLoaded &&
                  !postsHasError &&
                  posts.length > 0 && <PostsList posts={posts} />}
              </div>
            </div>
          </div>

          <div
            data-cy="Sidebar"
            className={classNames('tile', 'is-parent', 'is-8-desktop', {
              'Sidebar--open': selectedPost !== null,
            })}
          >
            <div className="tile is-child box is-success ">
              {selectedPost && <PostDetails post={selectedPost} />}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
