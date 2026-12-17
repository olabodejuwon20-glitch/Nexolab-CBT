import { describe, expect, it } from "vitest";
import { grade } from "./data";
import {
 originalQuestions, starterPrograms, questionsFor, initialProgramStore,
 gradeAttempt, programLabel, type Program
} from "./examPrograms";

describe("Nexolab examination programme catalog",()=>{
 it("provides all five optional school examination experiences",()=>{
  const types=new Set(starterPrograms.map(p=>p.type));
  expect([...types].sort()).toEqual(["digital","neco-prep","practice","school-mock","waec-prep"].sort());
  expect(Object.keys(programLabel)).toHaveLength(5);
 });
 it("seeds original question banks with unique IDs, valid MCQs and answer indices",()=>{
  expect(originalQuestions.length).toBeGreaterThan(20);
  expect(new Set(originalQuestions.map(q=>q.id)).size).toBe(originalQuestions.length);
  for(const q of originalQuestions){
   expect(q.prompt.trim().length).toBeGreaterThan(12);
   expect(q.options).toHaveLength(4);
   expect(q.options.every(x=>x.trim().length>0)).toBe(true);
   expect(q.answer).toBeGreaterThanOrEqual(0);
   expect(q.answer).toBeLessThan(q.options.length);
  }
  for(const subject of ["Basic Science","English Language","Mathematics","Biology"]){
   expect(questionsFor(subject).length).toBeGreaterThanOrEqual(5);
  }
 });
 it("maps every sample exam's question IDs to its declared subject",()=>{
  for(const p of starterPrograms){
   const found=p.questionIds.map(id=>originalQuestions.find(q=>q.id===id));
   expect(found.every(Boolean)).toBe(true);
   expect(found.every(q=>q?.subject===p.subject)).toBe(true);
  }
 });
 it("starts with all five programmes published and no student attempts",()=>{
  const seed=initialProgramStore();
  expect(seed.programs).toHaveLength(5);
  expect(seed.programs.every(p=>p.published)).toBe(true);
  expect(seed.activeAttemptId).toBeNull();
  expect(seed.attempts).toHaveLength(0);
 });
});
describe("demo examination scoring",()=>{
 it("grades correct, wrong and unanswered MCQ answers",()=>{
  const program=starterPrograms.find(p=>p.type==="waec-prep")!;
  const qs=program.questionIds.map(id=>originalQuestions.find(q=>q.id===id)!);
  const answers:Record<string,number>={[qs[0].id]:qs[0].answer,[qs[1].id]:(qs[1].answer+1)%4};
  const result=gradeAttempt(program,answers);
  expect(result.total).toBe(qs.length);
  expect(result.correct).toBe(1);
  expect(result.score).toBe(Math.round(100/qs.length));
 });
 it("supports custom school exam selection from a subject bank",()=>{
  const qs=questionsFor("Mathematics");
  const custom:Program={
   id:"test-digital",type:"digital",title:"First Term Mathematics",
   description:"Example",subject:"Mathematics",durationMin:30,published:true,
   className:"JSS 2",questionIds:qs.map(q=>q.id),custom:true
  };
  const answers=Object.fromEntries(qs.map(q=>[q.id,q.answer]));
  expect(gradeAttempt(custom,answers)).toEqual({correct:qs.length,total:qs.length,score:100});
  expect(grade(qs,answers).score).toBe(100);
 });
});
