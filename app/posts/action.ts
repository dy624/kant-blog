"use server";

import { pool } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

/**
 * useActionState에 연결하는 서버 전용 함수
 * _prev : 이전 결과 메시지, _ 데이터가 없음을 표시하는 관례
 * formData : 넘어온 폼 데이터
 */

export async function createPost(
  _prev: string,
  formData: FormData,
): Promise<string> {
  // 테스트용 2초 지연
  // await new Promise<void>((resolve) => setTimeout(resolve, 2000));

  // 클라이언트로 부터 전소 받은 데이터
  const title = String(formData.get("title")).trim();
  const content = String(formData.get("content") || "").trim();

  // 제목 , 내용 확인
  if (!title || !content) {
    return "제목과 내용을 입력하세요";
  }
  // DB Insert  로직
  try {
    await pool.query(
      "INSERT INTO public.posts (title, content) VALUES ($1, $2)",
      [title, content],
    );
  } catch (error) {
    console.error("글 저장 실패", error);
    return "저장실패";
  }

  // 화면 갱신
  revalidatePath("/posts");
  // 게시글 목록 페이지로 이동
  redirect("/posts");
}

export async function updatePost(
  _prev: string,
  formData: FormData,
): Promise<string> {
  const id = Number(formData.get("id"));
  const title = String(formData.get("title")).trim();
  const content = String(formData.get("content")).trim();

  try {
    const result = await pool.query(
      "UPDATE public.posts SET title = $1, content = $2 WHERE id = $3",
      [title, content, id],
    );
    if (result.rowCount === 0) return "수정할 글이 없습니다.";
  } catch (error) {
    console.error(error);
    return "글 수정 실패";
  }
  revalidatePath("/posts");
  revalidatePath(`/posts/${id}`);
  redirect(`/posts/${id}`);
}

export async function deletePost(
  _prev: string,
  formData: FormData,
): Promise<string> {
  const id = Number(formData.get("id"));
  try {
    const result = await pool.query("DELETE FROM public.posts WHERE id = $1", [
      id,
    ]);
    if (result.rowCount === 0) return "삭제할 글이 없습니다.";
  } catch (error) {
    console.error(error);
    return "글 삭제에 실패했습니다.";
  }
  revalidatePath("/posts");
  revalidatePath(`/posts/${id}`);
  redirect("/posts");
}
