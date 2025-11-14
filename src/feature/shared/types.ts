export interface IAuthor {
  id: number;
  name: string;
  first_name: string;
  last_name: string;
  email: string;
}

export interface IComment {
  id: number;
  text: string;
}

export interface IArticle {
  id: number;
  title: string;
  content: string;
  authorId: number;
  commentIds: number[];
}
