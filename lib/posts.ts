import { connection } from "next/server";
import { pool } from "@/lib/db";
import { Post } from "@/lib/types";

// 전체 데이터 반환
export async function getPosts(): Promise<Post[]> {
  // 접속
  await connection();
  const result = await pool.query<Post>(
    "SELECT id, title, content FROM public.posts ORDER BY id DESC",
  );
  return result.rows;
}

// 특정 id의 데이터 반환
export async function getPost(id: number): Promise<Post> {
  const result = await pool.query<Post>(
    "SELECT id, title, content FROM public.posts WHERE id = $1",
    [id],
  );
  return result.rows[0];
}
