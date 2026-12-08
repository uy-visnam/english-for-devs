import { notFound } from "next/navigation";
import { PracticeView } from "@/components/practice-view";
import { EXERCISES, getExercise, getNextExercise } from "@/data/exercises";

export function generateStaticParams() {
  return EXERCISES.map((e) => ({ id: e.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const ex = getExercise(id);
  return { title: ex ? `${ex.titleVi} · Tiếng Anh cho Dev` : "Không tìm thấy" };
}

export default async function LessonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const exercise = getExercise(id);
  if (!exercise) notFound();
  const next = getNextExercise(exercise.id);
  return <PracticeView key={exercise.id} exercise={exercise} nextId={next?.id ?? null} />;
}
