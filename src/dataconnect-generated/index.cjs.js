const { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } = require('firebase/data-connect');

const connectorConfig = {
  connector: 'example',
  service: 'news-site',
  location: 'us-east4'
};
exports.connectorConfig = connectorConfig;

const createBlogRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateBlog', inputVars);
}
createBlogRef.operationName = 'CreateBlog';
exports.createBlogRef = createBlogRef;

exports.createBlog = function createBlog(dcOrVars, vars) {
  return executeMutation(createBlogRef(dcOrVars, vars));
};

const listPostsByBlogRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListPostsByBlog', inputVars);
}
listPostsByBlogRef.operationName = 'ListPostsByBlog';
exports.listPostsByBlogRef = listPostsByBlogRef;

exports.listPostsByBlog = function listPostsByBlog(dcOrVars, vars) {
  return executeQuery(listPostsByBlogRef(dcOrVars, vars));
};

const updatePostRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'UpdatePost', inputVars);
}
updatePostRef.operationName = 'UpdatePost';
exports.updatePostRef = updatePostRef;

exports.updatePost = function updatePost(dcOrVars, vars) {
  return executeMutation(updatePostRef(dcOrVars, vars));
};

const deleteCommentRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'DeleteComment', inputVars);
}
deleteCommentRef.operationName = 'DeleteComment';
exports.deleteCommentRef = deleteCommentRef;

exports.deleteComment = function deleteComment(dcOrVars, vars) {
  return executeMutation(deleteCommentRef(dcOrVars, vars));
};
