import type { Metadata } from "next";
import { BookOpen } from "lucide-react";

import { LessonContent } from "@/components/lesson/LessonContent";
import { PageContainer } from "@/components/layout/PageContainer";
import { PrivatePagePlaceholder } from "@/components/layout/PrivatePagePlaceholder";
import { cashFlowLesson, getLessonBySlug, lessonTitleFromSlug } from "@/data/lessons";

interface LessonPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return [{ slug: cashFlowLesson.slug }];
}

export async function generateMetadata({ params }: LessonPageProps): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getLessonBySlug(slug);

  return {
    title: `${lesson?.title ?? lessonTitleFromSlug(slug)} — Mizar`,
    description: lesson
      ? `${lesson.duration} para aprender a leer el flujo de caja de tu negocio.`
      : "Una lección breve y aplicada a tu negocio.",
  };
}

export default async function LessonPage({ params }: LessonPageProps) {
  const { slug } = await params;
  const lesson = getLessonBySlug(slug);

  if (!lesson) {
    return (
      <PageContainer width="reading">
        <PrivatePagePlaceholder
          eyebrow="Aprender"
          title={lessonTitleFromSlug(slug)}
          description="Esta lección forma parte de los próximos pasos del recorrido de Mizar."
          icon={<BookOpen aria-hidden="true" size={24} />}
        />
      </PageContainer>
    );
  }

  return <LessonContent lesson={lesson} />;
}
