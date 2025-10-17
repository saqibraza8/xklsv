import { createBlogRef, listPostsByBlogRef, updatePostRef, deleteCommentRef } from '../../';
import { DataConnect, CallerSdkTypeEnum } from '@angular/fire/data-connect';
import { injectDataConnectQuery, injectDataConnectMutation } from '@tanstack-query-firebase/angular/data-connect';
import { inject, EnvironmentInjector } from '@angular/core';
export function injectCreateBlog(args, injector) {
  return injectDataConnectMutation(createBlogRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

export function injectListPostsByBlog(args, options, injector) {
  const finalInjector = injector || inject(EnvironmentInjector);
  const dc = finalInjector.get(DataConnect);
  const varsFactoryFn = (typeof args === 'function') ? args : () => args;
  return injectDataConnectQuery(() => {
    const addOpn = options && options();
    return {
      queryFn: () =>  listPostsByBlogRef(dc, varsFactoryFn()),
      ...addOpn
    };
  }, finalInjector, CallerSdkTypeEnum.GeneratedAngular);
}

export function injectUpdatePost(args, injector) {
  return injectDataConnectMutation(updatePostRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

export function injectDeleteComment(args, injector) {
  return injectDataConnectMutation(deleteCommentRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

