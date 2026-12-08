import { feedbackConfigured, transcriptionConfigured } from "@/lib/api-config";

export const dynamic = "force-dynamic";

export function GET() {
  return Response.json({
    feedback: feedbackConfigured(),
    transcription: transcriptionConfigured(),
  });
}
