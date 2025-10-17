import { CreateBlogData, CreateBlogVariables, ListPostsByBlogData, ListPostsByBlogVariables, UpdatePostData, UpdatePostVariables, DeleteCommentData, DeleteCommentVariables } from '../';
import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, MutationRef, MutationPromise} from '@angular/fire/data-connect';
import { CreateQueryResult, CreateMutationResult} from '@tanstack/angular-query-experimental';
import { CreateDataConnectQueryResult, CreateDataConnectQueryOptions, CreateDataConnectMutationResult, DataConnectMutationOptionsUndefinedMutationFn } from '@tanstack-query-firebase/angular/data-connect';
import { FirebaseError } from 'firebase/app';
import { Injector } from '@angular/core';

type CreateBlogOptions = DataConnectMutationOptionsUndefinedMutationFn<CreateBlogData, FirebaseError, CreateBlogVariables>;
export function injectCreateBlog(options?: CreateBlogOptions, injector?: Injector): CreateDataConnectMutationResult<CreateBlogData, CreateBlogVariables, CreateBlogVariables>;

type ListPostsByBlogArgs = ListPostsByBlogVariables | (() => ListPostsByBlogVariables);
export type ListPostsByBlogOptions = () => Omit<CreateDataConnectQueryOptions<ListPostsByBlogData, ListPostsByBlogVariables>, 'queryFn'>;
export function injectListPostsByBlog(args: ListPostsByBlogArgs, options?: ListPostsByBlogOptions, injector?: Injector): CreateDataConnectQueryResult<ListPostsByBlogData, ListPostsByBlogVariables>;

type UpdatePostOptions = DataConnectMutationOptionsUndefinedMutationFn<UpdatePostData, FirebaseError, UpdatePostVariables>;
export function injectUpdatePost(options?: UpdatePostOptions, injector?: Injector): CreateDataConnectMutationResult<UpdatePostData, UpdatePostVariables, UpdatePostVariables>;

type DeleteCommentOptions = DataConnectMutationOptionsUndefinedMutationFn<DeleteCommentData, FirebaseError, DeleteCommentVariables>;
export function injectDeleteComment(options?: DeleteCommentOptions, injector?: Injector): CreateDataConnectMutationResult<DeleteCommentData, DeleteCommentVariables, DeleteCommentVariables>;
