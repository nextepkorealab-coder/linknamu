import { NextResponse } from "next/server";
import { links } from "@/data/profile";
import { getDb, isDbConfigured } from "@/lib/mongodb";

export const runtime = "nodejs";
// 빌드 시점의 값이 캐시되지 않도록 요청마다 DB에서 읽는다.
export const dynamic = "force-dynamic";

type ClickDoc = { _id: string; count: number };

/** 모든 링크의 클릭 수를 { [링크 id]: 횟수 } 형태로 돌려준다. */
export async function GET() {
  if (!isDbConfigured()) {
    return NextResponse.json(
      { error: "MONGODB_URI가 설정되지 않아 클릭 수를 읽지 못했습니다." },
      { status: 503 },
    );
  }

  try {
    const db = await getDb();
    const docs = await db
      .collection<ClickDoc>("clicks")
      .find({ _id: { $in: links.map((link) => link.id) } })
      .toArray();
    return NextResponse.json(
      Object.fromEntries(docs.map((doc) => [doc._id, doc.count])),
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("클릭 수 조회 실패:", error);
    return NextResponse.json(
      { error: "클릭 수를 읽지 못했습니다." },
      { status: 500 },
    );
  }
}
