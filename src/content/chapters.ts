import type { Chapter } from '@/types';
import { ch05 } from './ch05';
import { ch06 } from './ch06';
import { ch07 } from './ch07';
import { ch08 } from './ch08';
import { ch09 } from './ch09';
import { ch10 } from './ch10';

export const chapters: Chapter[] = [ch05, ch06, ch07, ch08, ch09, ch10];

export function getChapter(id: string): Chapter | undefined {
  return chapters.find(c => c.id === id);
}

export function getTopic(chapterId: string, topicId: string) {
  const chapter = getChapter(chapterId);
  if (!chapter) return undefined;
  const topic = chapter.topics.find(t => t.id === topicId);
  if (!topic) return undefined;
  return { chapter, topic };
}
