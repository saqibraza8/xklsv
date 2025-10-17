import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, MutationRef, MutationPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface Blog_Key {
  id: UUIDString;
  __typename?: 'Blog_Key';
}

export interface Category_Key {
  id: UUIDString;
  __typename?: 'Category_Key';
}

export interface Comment_Key {
  id: UUIDString;
  __typename?: 'Comment_Key';
}

export interface CreateBlogData {
  blog_insert: Blog_Key;
}

export interface CreateBlogVariables {
  title: string;
  urlSlug: string;
  description?: string | null;
  headerImageUrl?: string | null;
}

export interface DeleteCommentData {
  comment_delete?: Comment_Key | null;
}

export interface DeleteCommentVariables {
  id: UUIDString;
}

export interface Follow_Key {
  followerId: UUIDString;
  followedId: UUIDString;
  __typename?: 'Follow_Key';
}

export interface ListPostsByBlogData {
  posts: ({
    id: UUIDString;
    title: string;
    content: string;
    createdAt: TimestampString;
    updatedAt: TimestampString;
  } & Post_Key)[];
}

export interface ListPostsByBlogVariables {
  blogId: UUIDString;
}

export interface PostCategory_Key {
  postId: UUIDString;
  categoryId: UUIDString;
  __typename?: 'PostCategory_Key';
}

export interface PostTag_Key {
  postId: UUIDString;
  tagId: UUIDString;
  __typename?: 'PostTag_Key';
}

export interface Post_Key {
  id: UUIDString;
  __typename?: 'Post_Key';
}

export interface Tag_Key {
  id: UUIDString;
  __typename?: 'Tag_Key';
}

export interface UpdatePostData {
  post_update?: Post_Key | null;
}

export interface UpdatePostVariables {
  id: UUIDString;
  title?: string | null;
  content?: string | null;
  excerpt?: string | null;
  featuredImageUrl?: string | null;
  publishedAt?: TimestampString | null;
  status?: string | null;
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

interface CreateBlogRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateBlogVariables): MutationRef<CreateBlogData, CreateBlogVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateBlogVariables): MutationRef<CreateBlogData, CreateBlogVariables>;
  operationName: string;
}
export const createBlogRef: CreateBlogRef;

export function createBlog(vars: CreateBlogVariables): MutationPromise<CreateBlogData, CreateBlogVariables>;
export function createBlog(dc: DataConnect, vars: CreateBlogVariables): MutationPromise<CreateBlogData, CreateBlogVariables>;

interface ListPostsByBlogRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListPostsByBlogVariables): QueryRef<ListPostsByBlogData, ListPostsByBlogVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListPostsByBlogVariables): QueryRef<ListPostsByBlogData, ListPostsByBlogVariables>;
  operationName: string;
}
export const listPostsByBlogRef: ListPostsByBlogRef;

export function listPostsByBlog(vars: ListPostsByBlogVariables): QueryPromise<ListPostsByBlogData, ListPostsByBlogVariables>;
export function listPostsByBlog(dc: DataConnect, vars: ListPostsByBlogVariables): QueryPromise<ListPostsByBlogData, ListPostsByBlogVariables>;

interface UpdatePostRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdatePostVariables): MutationRef<UpdatePostData, UpdatePostVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdatePostVariables): MutationRef<UpdatePostData, UpdatePostVariables>;
  operationName: string;
}
export const updatePostRef: UpdatePostRef;

export function updatePost(vars: UpdatePostVariables): MutationPromise<UpdatePostData, UpdatePostVariables>;
export function updatePost(dc: DataConnect, vars: UpdatePostVariables): MutationPromise<UpdatePostData, UpdatePostVariables>;

interface DeleteCommentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteCommentVariables): MutationRef<DeleteCommentData, DeleteCommentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteCommentVariables): MutationRef<DeleteCommentData, DeleteCommentVariables>;
  operationName: string;
}
export const deleteCommentRef: DeleteCommentRef;

export function deleteComment(vars: DeleteCommentVariables): MutationPromise<DeleteCommentData, DeleteCommentVariables>;
export function deleteComment(dc: DataConnect, vars: DeleteCommentVariables): MutationPromise<DeleteCommentData, DeleteCommentVariables>;

