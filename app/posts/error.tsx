//아무런 표기가 없으면 서브
"use client";

import Link from "next/link";

export default function ErrorPage() {
  return (
    // 프레그먼트 태그 : DOM 에 포함되지 않는다
    // JSX 전용 문법
    <>
      <h1>오류가 발생 했습니다.</h1>
      <Link href="/">홈으로 돌아가기</Link>
    </>
  );
}
