export type Role = "admin" | "teacher" | "student";
export type Section = "overview" | "questions" | "exams" | "results" | "take-exam" | "programs";
export type Question = { id: string; subject: string; topic: string; prompt: string; options: [string, string, string, string]; answer: number; explanation: string };
export type ExamConfig = { title: string; subject: string; durationMin: number; published: boolean };
export type Attempt = { startedAt: number; submittedAt?: number; answers: Record<string, number>; flagged: string[]; score?: number; total?: number };
export type DemoState = { questions: Question[]; exam: ExamConfig; attempt: Attempt | null };

export const seedQuestions: Question[] = [
  { id:"q01",subject:"Basic Science",topic:"Living things",prompt:"Which of these is a characteristic of living things?",options:["They never change","They reproduce","They do not need energy","They cannot respond to changes"],answer:1,explanation:"Reproduction is one of the characteristics of living things."},
  { id:"q02",subject:"Basic Science",topic:"Human body",prompt:"Which organ pumps blood around the human body?",options:["Lungs","Liver","Heart","Kidneys"],answer:2,explanation:"The heart pumps blood through the circulatory system."},
  { id:"q03",subject:"Basic Science",topic:"Matter",prompt:"What is the process of changing liquid water into water vapour called?",options:["Condensation","Freezing","Evaporation","Melting"],answer:2,explanation:"Evaporation changes liquid water to water vapour."},
  { id:"q04",subject:"Basic Science",topic:"Energy",prompt:"Which of the following is a renewable source of energy?",options:["Coal","Diesel","Natural gas","Sunlight"],answer:3,explanation:"Solar energy from sunlight is replenished naturally."},
  { id:"q05",subject:"Basic Science",topic:"Plants",prompt:"What do green plants absorb from the atmosphere during photosynthesis?",options:["Oxygen","Carbon dioxide","Nitrogen","Hydrogen"],answer:1,explanation:"Plants absorb carbon dioxide and use sunlight to make food."},
  { id:"q06",subject:"Basic Science",topic:"Forces",prompt:"Which force pulls objects toward the Earth?",options:["Magnetism","Friction","Gravity","Upthrust"],answer:2,explanation:"Gravity attracts objects toward the Earth."},
  { id:"q07",subject:"Basic Science",topic:"Electricity",prompt:"Which material generally allows electric current to pass through it easily?",options:["Rubber","Copper","Plastic","Dry wood"],answer:1,explanation:"Copper is an electrical conductor."},
  { id:"q08",subject:"Basic Science",topic:"Environment",prompt:"Which action helps reduce environmental pollution?",options:["Burning plastic waste","Throwing rubbish into rivers","Recycling used materials","Cutting down all trees"],answer:2,explanation:"Recycling keeps reusable waste out of the environment."},
  { id:"q09",subject:"Basic Science",topic:"Nutrition",prompt:"Which nutrient is mainly responsible for building and repairing body tissues?",options:["Protein","Water","Vitamins","Carbohydrates"],answer:0,explanation:"Proteins support tissue growth and repair."},
  { id:"q10",subject:"Basic Science",topic:"Solar system",prompt:"Which planet is known as the Red Planet?",options:["Earth","Mars","Venus","Jupiter"],answer:1,explanation:"Mars is called the Red Planet because of iron oxide on its surface."},
];

export const initialState = (): DemoState => ({
 questions: seedQuestions.map(q=>({...q,options:[...q.options] as Question["options"]})),
 exam: {title:"Basic Science — CBT Practice Assessment",subject:"Basic Science",durationMin:10,published:true},
 attempt:null
});
export const STORAGE_KEY = "nexolab-cbt-demo-v1";
export function loadState(): DemoState {
 try {
  const raw=localStorage.getItem(STORAGE_KEY);
  if(!raw) return initialState();
  const parsed=JSON.parse(raw) as DemoState;
  if(!Array.isArray(parsed.questions)||!parsed.exam || !Array.isArray(parsed.attempt?.flagged??[])) return initialState();
  return parsed;
 } catch {return initialState();}
}
export function saveState(data: DemoState):void {
 try {localStorage.setItem(STORAGE_KEY,JSON.stringify(data));}catch{/* Private browsing or storage quota. */}
}
export function grade(questions:Question[], answers:Record<string,number>):{score:number;correct:number;total:number} {
 const total=questions.length;
 const correct=questions.filter(q=>answers[q.id]===q.answer).length;
 return {score:total?Math.round(correct/total*100):0,correct,total};
}
