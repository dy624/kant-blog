"use server";
import { pool } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { DatabaseError } from "pg";
import { isValidMemberId } from "@/lib/members";

function isDuplicateEmail(error: unknown): boolean {
  return error instanceof DatabaseError && error.code === "23505";
}
export async function createMember(
  _prev: string,
  formData: FormData,
): Promise<string> {
  const email = String(formData.get("email") || "").trim();
  const name = String(formData.get("name") || "").trim();
  const password = String(formData.get("password") || "");
  const passwordConfirm = String(formData.get("passwordConfirm") || "");
  if (!email || !name || !password || !passwordConfirm) {
    return "다 입력 해라 좀";
  }
  if (email.indexOf("@") <= 0) return "이메일 형식이 정상이 아냐";

  if (name.length < 2 || name.length > 20) return "이걸 틀려?";

  if (password !== passwordConfirm) return "아 제발 비밀번호 잘 기억해봐";
  // createMember · updateMember의 catch 블록에서 사용
  try {
    // INSERT 또는 UPDATE 실행
    await pool.query(
      "INSERT INTO public.members (email, name, password) VALUES ($1, $2, $3)",
      [email, name, password],
    );
  } catch (error) {
    if (isDuplicateEmail(error)) return "이미 가입된 이메일입니다.";
    console.error(error);
    return "회원가입에 실패했습니다.";
  }
  revalidatePath("/members");
  redirect("/members");
}

export async function updateMember(
  _prev: string,
  formData: FormData,
): Promise<string> {
  const id = Number(formData.get("id") || "");
  const email = String(formData.get("email") || "").trim();
  const name = String(formData.get("name") || "").trim();

  if (!isValidMemberId(id)) return "잘못 됨";

  if (!name || !email) return "아 왜 빈칸이여";

  if (email.indexOf("@") <= 0) return "이메일 형식이 정상이 아냐";

  if (name.length < 2 || name.length > 20) return "이걸 틀려?";
  try {
    // INSERT 또는 UPDATE 실행
    await pool.query(
      "UPDATE public.members SET email = $1, name = $2 WHERE id = $3",
      [email, name, id],
    );
  } catch (error) {
    if (isDuplicateEmail(error)) return "이미 가입된 이메일입니다.";
    console.error(error);
    return "회원 수정에 실패했습니다.";
  }
  revalidatePath("/members");
  redirect("/members");
}

export async function deleteMember(
  _prev: string,
  formData: FormData,
): Promise<string> {
  const id = Number(formData.get("id"));
  if (!isValidMemberId(id)) return "잘못 됨";
  try {
    const result = await pool.query(
      "DELETE FROM public.members WHERE id = $1",
      [id],
    );
    if (result.rowCount === 0) return "삭제할 아이디가 없습니다.";
  } catch (error) {
    console.error(error);
    return "아이디 삭제에 실패했습니다.";
  }
  revalidatePath("/members");
  revalidatePath(`/members/${id}`);
  redirect("/members");
}
