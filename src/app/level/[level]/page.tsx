import { notFound } from "next/navigation";
import { LessonList } from "@/components/lesson-list";
import { LEVELS, getExercisesByLevel, getLevel } from "@/data/exercises";

export function generateStaticParams() {
  return LEVELS.map((l) => ({ level: String(l.level) }));
}

export async function generateMetadata({ params }: { params: Promise<{ level: string }> }) {
  const { level } = await params;
  const info = getLevel(Number(level));
  return { title: info ? `Cấp ${info.level}: ${info.nameVi} · Tiếng Anh cho Dev` : "Không tìm thấy" };
}

export default async function LevelPage({ params }: { params: Promise<{ level: string }> }) {
  const { level } = await params;
  const info = /^[1-5]$/.test(level) ? getLevel(Number(level)) : undefined;
  if (!info) notFound();
  return <LessonList level={info} lessons={getExercisesByLevel(info.level)} />;
}
