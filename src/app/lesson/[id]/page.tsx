import { notFound } from "next/navigation";
import { PracticeView } from "@/components/practice-view";
import { EXERCISES, getExercise, getNextExercise } from "@/data/exercises";
import { formatIpa } from "@/lib/ipa";
import { buildListeningOptions } from "@/lib/listening";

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
  // Phiên âm tính phía server (từ điển nặng, không đưa xuống trình duyệt).
  const ipa = {
    sample: formatIpa(exercise.sampleEn),
    phrases: exercise.phrases.map((p) => formatIpa(p.en)),
  };
  return <PracticeView
      key={exercise.id}
      exercise={exercise}
      nextId={next?.id ?? null}
      ipa={ipa}
      listeningOptions={buildListeningOptions(exercise)}
    />;
}
