import { notFound, redirect } from "next/navigation";
import { getArticle } from "@/lib/blog/articles";
import { getTopic } from "@/lib/blog/topics";
import { CHEMIN_ADMIN } from "@/lib/admin";
import ArticleEditor from "./editor-client";

type Params = { params: Promise<{ id: string }> };

export default async function EditArticlePage({ params }: Params) {
  const { id } = await params;
  const topic = await getTopic(id);
  if (!topic) notFound();
  if (!topic.slug) redirect(`${CHEMIN_ADMIN}/blog/${id}`);

  const article = await getArticle(topic.slug);
  if (!article) redirect(`${CHEMIN_ADMIN}/blog/${id}`);

  return <ArticleEditor key={article.generatedAt} topic={topic} article={article} />;
}
