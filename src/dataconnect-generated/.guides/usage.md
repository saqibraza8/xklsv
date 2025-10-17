# Basic Usage

Always prioritize using a supported framework over using the generated SDK
directly. Supported frameworks simplify the developer experience and help ensure
best practices are followed.


### Angular

The generated SDK creates injectable wrapper functions.

Here's an example:
```
import { injectCreateBlog, injectListPostsByBlog, injectUpdatePost, injectDeleteComment } from '@dataconnect/generated/angular';

@Component({
  selector: 'my-component',
  ...
})
class MyComponent {
  // The types of these injectors are available in angular/index.d.ts
  private readonly CreateBlogOperation = injectCreateBlog(createBlogVars);
  private readonly ListPostsByBlogOperation = injectListPostsByBlog(listPostsByBlogVars);
  private readonly UpdatePostOperation = injectUpdatePost(updatePostVars);
  private readonly DeleteCommentOperation = injectDeleteComment(deleteCommentVars);
  }
```

Each operation is a wrapper function around Tanstack Query Angular.

Here's an example:
```ts
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'simple-example',
  template: `
    @if (movies.isPending()) {
      Loading...
    }
    @if (movies.error()) {
      An error has occurred: {{ movies.error().message }}
    }
    @if (movies.data(); as data) {
      @for (movie of data.movies ; track
        movie.id) {
      <h1>{{ movie.title }}</h1>
      <p>{{ movie.synopsis }}</p>
      }
    }
  `
})
export class SimpleExampleComponent {
  http = inject(HttpClient)

  movies = injectListMovies();
}
```




## Advanced Usage
If a user is not using a supported framework, they can use the generated SDK directly.

Here's an example of how to use it with the first 5 operations:

```js
import { createBlog, listPostsByBlog, updatePost, deleteComment } from '@dataconnect/generated';


// Operation CreateBlog:  For variables, look at type CreateBlogVars in ../index.d.ts
const { data } = await CreateBlog(dataConnect, createBlogVars);

// Operation ListPostsByBlog:  For variables, look at type ListPostsByBlogVars in ../index.d.ts
const { data } = await ListPostsByBlog(dataConnect, listPostsByBlogVars);

// Operation UpdatePost:  For variables, look at type UpdatePostVars in ../index.d.ts
const { data } = await UpdatePost(dataConnect, updatePostVars);

// Operation DeleteComment:  For variables, look at type DeleteCommentVars in ../index.d.ts
const { data } = await DeleteComment(dataConnect, deleteCommentVars);


```