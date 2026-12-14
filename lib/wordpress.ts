// Description: WordPress API functions
// Used to fetch data from a WordPress site using the WordPress REST API
// Types are imported from `wp.d.ts`

import querystring from "query-string";

import {
  Post,
  Category,
  Tag,
  Page,
  Author,
  FeaturedMedia,
} from "./wordpress.d";

const baseUrl = process.env.WORDPRESS_URL;

function getUrl(path: string, query?: Record<string, any>) {
  const params = query ? querystring.stringify(query) : null;
  return `${baseUrl}${path}${params ? `?${params}` : ""}`;
}

async function wpGet<T>(
  path: string,
  query: Record<string, any> | undefined,
  fallback: T
): Promise<T> {
  if (!baseUrl) return fallback;
  try {
    const response = await fetch(getUrl(path, query), {
      next: { revalidate: 3600 },
    });
    if (!response.ok) return fallback;
    return (await response.json()) as T;
  } catch {
    return fallback;
  }
}

export async function getAllPosts(filterParams?: {
  author?: string;
  tag?: string;
  category?: string;
}): Promise<Post[]> {
  const posts = await wpGet<Post[]>("/wp-json/wp/v2/posts", {
    author: filterParams?.author,
    tags: filterParams?.tag,
    categories: filterParams?.category,
  }, []);
  return Array.isArray(posts) ? posts : [];
}

export async function getPostById(id: number): Promise<Post> {
  return wpGet<Post>(`/wp-json/wp/v2/posts/${id}`, undefined, {} as Post);
}

export async function getPostBySlug(slug: string): Promise<Post> {
  const post = await wpGet<Post[]>("/wp-json/wp/v2/posts", { slug }, []);
  return post[0];
}

export async function getAllCategories(): Promise<Category[]> {
  const categories = await wpGet<Category[]>(
    "/wp-json/wp/v2/categories",
    undefined,
    []
  );
  return Array.isArray(categories) ? categories : [];
}

export async function getCategoryById(id: number): Promise<Category> {
  return wpGet<Category>(
    `/wp-json/wp/v2/categories/${id}`,
    undefined,
    {} as Category
  );
}

export async function getCategoryBySlug(slug: string): Promise<Category> {
  const category = await wpGet<Category[]>(
    "/wp-json/wp/v2/categories",
    { slug },
    []
  );
  return category[0];
}

export async function getPostsByCategory(categoryId: number): Promise<Post[]> {
  const posts = await wpGet<Post[]>(
    "/wp-json/wp/v2/posts",
    { categories: categoryId },
    []
  );
  return Array.isArray(posts) ? posts : [];
}

export async function getPostsByTag(tagId: number): Promise<Post[]> {
  const posts = await wpGet<Post[]>("/wp-json/wp/v2/posts", { tags: tagId }, []);
  return Array.isArray(posts) ? posts : [];
}

export async function getTagsByPost(postId: number): Promise<Tag[]> {
  const tags = await wpGet<Tag[]>("/wp-json/wp/v2/tags", { post: postId }, []);
  return Array.isArray(tags) ? tags : [];
}

export async function getAllTags(): Promise<Tag[]> {
  const tags = await wpGet<Tag[]>("/wp-json/wp/v2/tags", undefined, []);
  return Array.isArray(tags) ? tags : [];
}

export async function getTagById(id: number): Promise<Tag> {
  return wpGet<Tag>(`/wp-json/wp/v2/tags/${id}`, undefined, {} as Tag);
}

export async function getTagBySlug(slug: string): Promise<Tag> {
  const tag = await wpGet<Tag[]>("/wp-json/wp/v2/tags", { slug }, []);
  return tag[0];
}

export async function getAllPages(): Promise<Page[]> {
  const pages = await wpGet<Page[]>("/wp-json/wp/v2/pages", undefined, []);
  return Array.isArray(pages) ? pages : [];
}

export async function getPageById(id: number): Promise<Page> {
  return wpGet<Page>(`/wp-json/wp/v2/pages/${id}`, undefined, {} as Page);
}

export async function getPageBySlug(slug: string): Promise<Page> {
  const page = await wpGet<Page[]>("/wp-json/wp/v2/pages", { slug }, []);
  return page[0];
}

export async function getAllAuthors(): Promise<Author[]> {
  const authors = await wpGet<Author[]>("/wp-json/wp/v2/users", undefined, []);
  return Array.isArray(authors) ? authors : [];
}

export async function getAuthorById(id: number): Promise<Author> {
  return wpGet<Author>(`/wp-json/wp/v2/users/${id}`, undefined, {} as Author);
}

export async function getAuthorBySlug(slug: string): Promise<Author> {
  const author = await wpGet<Author[]>("/wp-json/wp/v2/users", { slug }, []);
  return author[0];
}

export async function getPostsByAuthor(authorId: number): Promise<Post[]> {
  const posts = await wpGet<Post[]>(
    "/wp-json/wp/v2/posts",
    { author: authorId },
    []
  );
  return Array.isArray(posts) ? posts : [];
}

export async function getPostsByAuthorSlug(
  authorSlug: string
): Promise<Post[]> {
  const author = await getAuthorBySlug(authorSlug);
  if (!author?.id) return [];
  return getPostsByAuthor(author.id);
}

export async function getPostsByCategorySlug(
  categorySlug: string
): Promise<Post[]> {
  const category = await getCategoryBySlug(categorySlug);
  if (!category?.id) return [];
  return getPostsByCategory(category.id);
}

export async function getPostsByTagSlug(tagSlug: string): Promise<Post[]> {
  const tag = await getTagBySlug(tagSlug);
  if (!tag?.id) return [];
  return getPostsByTag(tag.id);
}

export async function getFeaturedMediaById(id: number): Promise<FeaturedMedia> {
  return wpGet<FeaturedMedia>(
    `/wp-json/wp/v2/media/${id}`,
    undefined,
    {} as FeaturedMedia
  );
}
