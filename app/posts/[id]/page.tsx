import DeletePostForm from "@/components/DeletePostForm";
import LikeButton from "@/components/LikeButton";
import { getPost } from "@/lib/posts";
import Link from "next/link";
import { notFound } from "next/navigation";

// ../../../components/LikeButton @ 이것을 사용하요 줄임

export default async function PostPage({ params }: PageProps<"/posts/[id]">) {
  const { id } = await params; // URL의 id값이 넘어온다

  // DB에서 세부 데이터 Fetch 로직 실행
  const post = await getPost(Number(id));

  if (!post) notFound();

  return (
    <div>
      <h1>게시글 번호: {id}</h1>
      <p>{post.title}</p>
      <p>{post.content}</p>
      <LikeButton />
      {/* 수정 페이지로 이동 */}
      <p>
        <Link href={`/posts/${post.id}/edit`}>수정</Link>
      </p>
      {/* 삭제 컴퍼런트 추가 */}
      <DeletePostForm id={post.id} />
    </div>
  );
}
