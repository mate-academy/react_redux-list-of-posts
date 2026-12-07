import React, { useEffect } from 'react';
import classNames from 'classnames';

import 'bulma/css/bulma.css';
import '@fortawesome/fontawesome-free/css/all.css';
import './App.scss';

import { PostsList } from './components/PostsList';
import { PostDetails } from './components/PostDetails';
import { UserSelector } from './components/UserSelector';
import { Loader } from './components/Loader';

import { getUserPosts } from './api/posts';
import { getUsers } from './api/users';

import { useAppDispatch, useAppSelector } from './app/hooks';

import { setUsers } from './features/users';
import { setAuthor } from './features/author';
import {
  resetPosts,
  setPosts,
  setPostsError,
  setPostsLoading,
} from './features/posts';
import { setSelectedPost } from './features/selectedPost';

export const App: React.FC = () => {
  const dispatch = useAppDispatch();

  const author = useAppSelector(state => state.author);
  const posts = useAppSelector(state => state.posts);
  const selectedPost = useAppSelector(state => state.selectedPost);

  useEffect(() => {
    getUsers().then(users => {
      dispatch(setUsers(users));
    });
  }, [dispatch]);

  useEffect(() => {
    dispatch(setSelectedPost(null));

    if (!author) {
      dispatch(resetPosts());

      return;
    }

    let isActive = true;

    dispatch(setPostsLoading());

    getUserPosts(author.id)
      .then(loadedPosts => {
        if (isActive) {
          dispatch(setPosts(loadedPosts));
        }
      })
      .catch(() => {
        if (isActive) {
          dispatch(setPostsError());
        }
      });

    return () => {
      isActive = false;
    };
  }, [author, dispatch]);

  const showNoPosts =
    Boolean(author) &&
    posts.loaded &&
    !posts.hasError &&
    posts.items.length === 0;

  const showPosts =
    Boolean(author) &&
    posts.loaded &&
    !posts.hasError &&
    posts.items.length > 0;

  return (
    <main className="section">
      <div className="container">
        <div className="tile is-ancestor">
          <div className="tile is-parent">
            <div className="tile is-child box is-success">
              <div className="block">
                <UserSelector
                  value={author}
                  onChange={user => dispatch(setAuthor(user))}
                />
              </div>

              <div className="block" data-cy="MainContent">
                {!author && <p data-cy="NoSelectedUser">No user selected</p>}

                {author && !posts.loaded && <Loader />}

                {author && posts.loaded && posts.hasError && (
                  <div
                    className="notification is-danger"
                    data-cy="PostsLoadingError"
                  >
                    Something went wrong!
                  </div>
                )}

                {showNoPosts && (
                  <div className="notification is-warning" data-cy="NoPostsYet">
                    No posts yet
                  </div>
                )}

                {showPosts && (
                  <PostsList
                    posts={posts.items}
                    selectedPostId={selectedPost?.id}
                    onPostSelected={post => dispatch(setSelectedPost(post))}
                  />
                )}
              </div>
            </div>
          </div>

          <div
            data-cy="Sidebar"
            className={classNames(
              'tile',
              'is-parent',
              'is-8-desktop',
              'Sidebar',
              {
                'Sidebar--open': selectedPost,
              },
            )}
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
