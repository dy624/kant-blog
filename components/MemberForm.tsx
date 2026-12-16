"use client";

import { useActionState } from "react";
import type { Member } from "@/lib/types";

type MemberFormProps = {
  action: (prev: string, formData: FormData) => Promise<string>;
  member?: Member;
};

export default function MemberForm({ action, member }: MemberFormProps) {
  const [state, formAction, pending] = useActionState(action, "");

  return (
    <form action={formAction} className="post-form">
      {/* 숨겨진 태그 id */}
      {member && <input type="hidden" name="id" value={member.id} />}
      <label>
        이메일{" "}
        <input
          type="email"
          name="email"
          required
          defaultValue={member?.email}
        ></input>
      </label>
      <label>
        이름
        <input
          type="text"
          name="name"
          required
          defaultValue={member?.name}
        ></input>
      </label>
      {/* member가 없으면(가입) 비밀번호 입력란을 표시합니다. */}
      {!member && (
        <>
          <label>
            비밀번호
            <input type="password" name="password" required />
          </label>
          <label>
            비밀번호 확인
            <input type="password" name="passwordConfirm" required />
          </label>
        </>
      )}

      {/* 처리 중에 중복 제출을 방지하기 위해 버튼을 비화성화 */}
      <button type="submit" disabled={pending}>
        {pending ? "저장 중 ..." : "저장"}
      </button>

      {/* 서버가 반환한 메시지 출력 */}
      <p>{state}</p>
    </form>
  );
}
