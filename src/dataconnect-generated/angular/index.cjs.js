const { createBlogRef, listPostsByBlogRef, updatePostRef, deleteCommentRef } = require('../');
const { DataConnect, CallerSdkTypeEnum } = require('@angular/fire/data-connect');
const { injectDataConnectQuery, injectDataConnectMutation } = require('@tanstack-query-firebase/angular/data-connect');
const { inject, EnvironmentInjector } = require('@angular/core');

exports.injectCreateBlog = function injectCreateBlog(args, injector) {
  return injectDataConnectMutation(createBlogRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectListPostsByBlog = function injectListPostsByBlog(args, options, injector) {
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

exports.injectUpdatePost = function injectUpdatePost(args, injector) {
  return injectDataConnectMutation(updatePostRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

exports.injectDeleteComment = function injectDeleteComment(args, injector) {
  return injectDataConnectMutation(deleteCommentRef, args, injector, CallerSdkTypeEnum.GeneratedAngular);
}

