import { seedQuestions, type Question } from "./data";

/** All content here is ORIGINAL EXAMPLE CONTENT for sales demonstrations,
 * not licensed WAEC/NECO past questions or a real examination bank. */
export type ProgramType = "practice" | "school-mock" | "waec-prep" | "neco-prep" | "digital";
export type Program = {
  id: string;
  type: ProgramType;
  title: string;
  description: string;
  subject: string;
  durationMin: number;
  published: boolean;
  className: string;
  questionIds: string[];
  custom?: boolean;
};
export type ProgramAttempt = {
  id: string;
  programId: string;
  subject: string;
  startedAt: number;
  submittedAt?: number;
  answers: Record<string, number>;
  flagged: string[];
  score?: number;
  correct?: number;
  total?: number;
};
export type ProgramStore = {
  programs: Program[];
  attempts: ProgramAttempt[];
  activeAttemptId: string | null;
  customQuestions: Question[];
};
export const PROGRAMS_KEY = "nexolab-exam-programs-v1";
const make = (
 id:string,subject:string,topic:string,prompt:string,options:[string,string,string,string],answer:number,explanation:string
):Question=>({id,subject,topic,prompt,options,answer,explanation});

export const originalQuestions: Question[] = [
 ...seedQuestions.map(q=>({...q,id:`science-${q.id}`})),
 make("eng01","English Language","Grammar","Choose the sentence with correct subject–verb agreement.",
  ["The students studies daily.","The students study daily.","The students studying daily.","The students has studied daily."],1,"A plural subject takes the plural verb 'study'."),
 make("eng02","English Language","Vocabulary","Which word is closest in meaning to 'brief'?",["Lengthy","Concise","Unclear","Distant"],1,"Brief means short or concise."),
 make("eng03","English Language","Parts of speech","Identify the adverb in: 'Ada spoke softly during the meeting.'",["Ada","Spoke","Softly","Meeting"],2,"Softly describes how Ada spoke."),
 make("eng04","English Language","Punctuation","Which sentence uses a question mark correctly?",["Where are you going?","Where are you going.","Where are you going!","Where are you going,"],0,"Direct questions typically end with a question mark."),
 make("eng05","English Language","Tenses","Choose the correct past tense of 'write'.",["Writed","Wrote","Written","Writing"],1,"Wrote is the simple past form of write."),
 make("eng06","English Language","Grammar","Complete the sentence: 'Neither of the boys ___ late.'",["are","were","is","be"],2,"In formal standard English, 'neither' is treated as singular here."),
 make("math01","Mathematics","Algebra","Solve for x: 3x + 5 = 20.",["3","5","7","15"],1,"Subtract 5 to obtain 3x = 15, then divide by 3."),
 make("math02","Mathematics","Fractions","What is 3/4 of 32?",["18","20","24","28"],2,"32 divided by 4, multiplied by 3, equals 24."),
 make("math03","Mathematics","Geometry","Find the area of a rectangle of length 9 cm and width 4 cm.",["13 cm²","26 cm²","36 cm²","40 cm²"],2,"Area is length multiplied by width: 9 × 4 = 36 cm²."),
 make("math04","Mathematics","Percentage","What is 15% of 200?",["15","20","30","45"],2,"0.15 × 200 = 30."),
 make("math05","Mathematics","Indices","Evaluate 2³ × 2².",["10","16","32","64"],2,"2³ × 2² = 2⁵ = 32."),
 make("math06","Mathematics","Statistics","Find the mean of 4, 6, 8 and 10.",["6","7","8","9"],1,"(4 + 6 + 8 + 10) / 4 = 7."),
 make("bio01","Biology","Cell structure","Which organelle is primarily responsible for producing ATP during aerobic respiration?",["Ribosome","Mitochondrion","Nucleus","Golgi body"],1,"Mitochondria are major sites of aerobic ATP production."),
 make("bio02","Biology","Genetics","What term describes alternative forms of a gene?",["Chromatids","Alleles","Tissues","Gametes"],1,"Alleles are alternative versions of a gene."),
 make("bio03","Biology","Ecology","Which organisms break down dead organic material?",["Producers","Herbivores","Decomposers","Predators"],2,"Decomposers recycle nutrients from dead matter."),
 make("bio04","Biology","Photosynthesis","Which pigment mainly captures light energy in green plants?",["Melanin","Chlorophyll","Haemoglobin","Keratin"],1,"Chlorophyll absorbs light energy used during photosynthesis."),
 make("bio05","Biology","Human systems","Where does most nutrient absorption occur in the human digestive system?",["Stomach","Large intestine","Small intestine","Oesophagus"],2,"The small intestine absorbs most digested nutrients."),
 make("bio06","Biology","Evolution","Which scientist is most closely associated with natural selection?",["Isaac Newton","Charles Darwin","Louis Pasteur","Michael Faraday"],1,"Darwin developed the theory of evolution by natural selection."),
];
export const subjects = ["Basic Science","English Language","Mathematics","Biology"] as const;
export function questionsFor(subject:string):Question[]{
 return originalQuestions.filter(q=>q.subject===subject);
}
export const starterPrograms:Program[] = [
 {id:"practice-science",type:"practice",title:"Daily Learning Practice",description:"Practice at your own pace, build confidence and review explanations.",subject:"Basic Science",durationMin:0,published:true,className:"JSS 2A",questionIds:questionsFor("Basic Science").map(q=>q.id)},
 {id:"school-mock-demo",type:"school-mock",title:"School Mock Examination",description:"Rehearse exam-day conditions before the main school examination.",subject:"Basic Science",durationMin:15,published:true,className:"JSS 2A",questionIds:questionsFor("Basic Science").map(q=>q.id)},
 {id:"waec-demo",type:"waec-prep",title:"WAEC-Style Practice",description:"Original sample questions to prepare candidates for secondary-school examinations.",subject:"English Language",durationMin:20,published:true,className:"SS 3",questionIds:questionsFor("English Language").map(q=>q.id)},
 {id:"neco-demo",type:"neco-prep",title:"NECO-Style Practice",description:"Build exam readiness with original sample questions and performance reviews.",subject:"Biology",durationMin:20,published:true,className:"SS 3",questionIds:questionsFor("Biology").map(q=>q.id)},
 {id:"digital-demo",type:"digital",title:"Digital First-Term Examination",description:"School-administered computer-based examinations with custom branding.",subject:"Mathematics",durationMin:15,published:true,className:"JSS 2A",questionIds:questionsFor("Mathematics").map(q=>q.id)},
];
export const initialProgramStore=():ProgramStore=>({
 programs:starterPrograms.map(p=>({...p,questionIds:[...p.questionIds]})),
 attempts:[],
 activeAttemptId:null,
 customQuestions:[]
});
export function loadProgramStore():ProgramStore {
 try {
  const raw=localStorage.getItem(PROGRAMS_KEY);
  if(!raw)return initialProgramStore();
  const data=JSON.parse(raw) as ProgramStore;
  if(!Array.isArray(data.programs)||!Array.isArray(data.attempts)||typeof data.activeAttemptId==="undefined")return initialProgramStore();
  return {...data,customQuestions:Array.isArray(data.customQuestions)?data.customQuestions:[]};
 }catch{return initialProgramStore();}
}
export function saveProgramStore(data:ProgramStore):void{
 try{localStorage.setItem(PROGRAMS_KEY,JSON.stringify(data));}catch{/* Local storage can be unavailable. */}
}
export function gradeAttempt(program:Program,answers:Record<string,number>,extraQuestions:Question[]=[]){
 const bank=[...originalQuestions,...extraQuestions];
 const qs=program.questionIds.map(id=>bank.find(q=>q.id===id)).filter((q):q is Question=>!!q);
 const correct=qs.filter(q=>answers[q.id]===q.answer).length;
 return {correct,total:qs.length,score:qs.length?Math.round(correct/qs.length*100):0};
}
export const programLabel:Record<ProgramType,string>={
 practice:"Personal practice","school-mock":"School mock","waec-prep":"WAEC preparation","neco-prep":"NECO preparation","digital":"Digital examination"
};
