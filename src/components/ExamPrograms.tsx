import { useCallback, useEffect, useState } from "react";
import {
 ArrowLeft, ArrowRight, BarChart3, BookOpen, BookOpenCheck, CheckCircle2,
 ClipboardCheck, Clock3, FileText, GraduationCap, LockKeyhole, Play,
 Plus, RotateCcw, Save, School2, Search, ShieldCheck, Sparkles, Target, Trophy,
 Users, X, Download
} from "lucide-react";
import ExamExperience from "./ExamExperience";
import type { Role, Question } from "../data";
import {
 type Program, type ProgramType, type ProgramAttempt, type ProgramStore,
 PROGRAMS_KEY, initialProgramStore, loadProgramStore, saveProgramStore,
 originalQuestions, questionsFor, subjects, programLabel, gradeAttempt
} from "../examPrograms";
import "../programs.css";

type Props = {role:Role;onRunningChange:(running:boolean)=>void};
type View = "catalog" | "lobby" | "running" | "result" | "manage" | "history";
const typeInfo:Record<ProgramType,{icon:typeof Target;color:string;subtitle:string}> = {
 practice:{icon:BookOpen,color:"blue",subtitle:"Learn at your own pace"},
 "school-mock":{icon:Target,color:"orange",subtitle:"Build exam-day confidence"},
 "waec-prep":{icon:GraduationCap,color:"purple",subtitle:"Prepare for WAEC"},
 "neco-prep":{icon:BookOpenCheck,color:"sky",subtitle:"Prepare for NECO"},
 digital:{icon:ClipboardCheck,color:"teal",subtitle:"School examination delivery"}
};
const formatDate=(stamp:number)=>new Date(stamp).toLocaleDateString("en-NG",{day:"numeric",month:"short",year:"numeric"});
const formatDuration=(minutes:number)=>minutes===0?"Untimed":`${minutes} min`;
function findQuestions(program:Program,subject:string,extra:Question[]=[]):Question[]{
 const bank=[...originalQuestions,...extra];
 const ids=program.type==="waec-prep"||program.type==="neco-prep"?questionsFor(subject).map(q=>q.id):program.questionIds;
 return ids.map(id=>bank.find(q=>q.id===id)).filter((q):q is Question=>Boolean(q));
}
function escapeCsv(v:string|number){const value=String(v);return `"${value.replace(/"/g,'""')}"`;}
function downloadResults(attempts:ProgramAttempt[],programs:Program[]){
 const rows=[["Exam","Subject","Submitted","Score","Correct","Questions"]];
 for(const a of attempts.filter(a=>a.submittedAt)){rows.push([programs.find(p=>p.id===a.programId)?.title??"Deleted exam",a.subject,formatDate(a.submittedAt!),String(a.score??0),String(a.correct??0),String(a.total??0)]);}
 const csv=rows.map(row=>row.map(escapeCsv).join(",")).join("\r\n");
 const objectUrl=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));
 const link=document.createElement("a");link.href=objectUrl;link.download="nexolab-demo-exam-results.csv";link.click();URL.revokeObjectURL(objectUrl);
}
const blankDraft=()=>({title:"",subject:"Basic Science",durationMin:30,type:"digital" as "digital"|"school-mock",className:"JSS 2A",published:true});

export default function ExamPrograms({role,onRunningChange}:Props){
 const [data,setData]=useState<ProgramStore>(loadProgramStore);
 const [view,setView]=useState<View>("catalog");
 const [selectedId,setSelectedId]=useState<string|null>(null);
 const [subject,setSubject]=useState<string>("English Language");
 const [current,setCurrent]=useState(0);
 const [now,setNow]=useState(Date.now());
 const [submitPrompt,setSubmitPrompt]=useState(false);
 const [editing,setEditing]=useState(false);
 const [questionEditing,setQuestionEditing]=useState(false);
 const [questionDraft,setQuestionDraft]=useState({subject:"Basic Science",topic:"General",prompt:"",options:["","","",""] as [string,string,string,string],answer:0});
 const [draft,setDraft]=useState(blankDraft);
 const [notice,setNotice]=useState("Progress saved in this browser");
 const [filter,setFilter]=useState<ProgramType|"all">("all");
 const [query,setQuery]=useState("");
 const [resultAttemptId,setResultAttemptId]=useState<string|null>(null);
 const selectedProgram=data.programs.find(p=>p.id===selectedId);
 const active=data.attempts.find(a=>a.id===data.activeAttemptId&&!a.submittedAt)||null;
 const activeProgram=active?data.programs.find(p=>p.id===active.programId):null;
 const activeQuestions=activeProgram&&active?findQuestions(activeProgram,active.subject,data.customQuestions):[];
 const activeTimed=Boolean(activeProgram&&activeProgram.durationMin>0&&activeProgram.type!=="practice");
 const secondsLeft=active&&activeProgram&&activeTimed
  ?Math.max(0,activeProgram.durationMin*60-Math.floor((now-active.startedAt)/1000)):3600;
 const finished=data.attempts.filter(a=>a.submittedAt);
 const selectedResult=data.attempts.find(a=>a.id===resultAttemptId)||finished[finished.length-1];
 const resultProgram=data.programs.find(p=>p.id===selectedResult?.programId);
 const resultQuestions=resultProgram&&selectedResult?findQuestions(resultProgram,selectedResult.subject,data.customQuestions):[];
 const totalQuestions=data.programs.reduce((sum,p)=>sum+p.questionIds.length,0);
 const completed=finished.length;
 const avg=finished.length?Math.round(finished.reduce((sum,a)=>sum+(a.score??0),0)/finished.length):0;
 const allowedPrograms=data.programs.filter(p=>role!=="student"||p.published);
 const visiblePrograms=allowedPrograms.filter(p=>(filter==="all"||p.type===filter)&&(`${p.title} ${p.description} ${p.subject}`.toLowerCase().includes(query.toLowerCase())));
 const activeProgramId=active?.programId;
 useEffect(()=>saveProgramStore(data),[data]);
 useEffect(()=>onRunningChange(view==="running"&&!!active),[view,active]);
 useEffect(()=>{if(!active)return;const timer=window.setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(timer);},[active?.id]);
 const finish=useCallback(()=>{
  setData(prev=>{
   const currentAttempt=prev.attempts.find(a=>a.id===prev.activeAttemptId);
   const program=prev.programs.find(p=>p.id===currentAttempt?.programId);
   if(!currentAttempt||!program||currentAttempt.submittedAt)return prev;
   const result=gradeAttempt({...program,questionIds:findQuestions(program,currentAttempt.subject,prev.customQuestions).map(q=>q.id)},currentAttempt.answers,prev.customQuestions);
   return {...prev,activeAttemptId:null,attempts:prev.attempts.map(a=>a.id===currentAttempt.id?{...a,submittedAt:Date.now(),...result}:a)};
  });
  setResultAttemptId(null);setSubmitPrompt(false);setView("result");
 },[]);
 useEffect(()=>{
  if(active&&activeTimed&&secondsLeft===0)finish();
 },[active?.id,activeTimed,secondsLeft,finish]);
 useEffect(()=>{
  if(active){setSelectedId(activeProgramId??null);setView("running");}
 },[]); // Preserve active demonstration on reload
 const openProgram=(p:Program)=>{
  if(role==="student"&&!p.published)return;
  setSelectedId(p.id);
  setSubject(p.subject);
  setView("lobby");
 };
 const begin=()=>{
  if(!selectedProgram||role!=="student"||!selectedProgram.published)return;
  const qs=findQuestions(selectedProgram,subject,data.customQuestions);
  if(qs.length===0)return;
  const attempt:ProgramAttempt={id:`demo-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,programId:selectedProgram.id,subject:subject,startedAt:Date.now(),answers:{},flagged:[]};
  setData(prev=>({...prev,activeAttemptId:attempt.id,attempts:[...prev.attempts,attempt]}));
  setCurrent(0);setNow(Date.now());setNotice("Progress saved in this browser");setView("running");
 };
 const editActive=(f:(a:ProgramAttempt)=>ProgramAttempt)=>{
  setData(prev=>({...prev,attempts:prev.attempts.map(a=>a.id===prev.activeAttemptId&&!a.submittedAt?f(a):a)}));
 };
 const answer=(index:number)=>{
  if(!active||!activeQuestions[current]||secondsLeft<=0)return;
  const id=activeQuestions[current].id;
  editActive(a=>({...a,answers:{...a.answers,[id]:index}}));setNotice("Answer saved locally");
 };
 const flag=()=>{
  const id=activeQuestions[current]?.id;
  if(!id)return;
  editActive(a=>({...a,flagged:a.flagged.includes(id)?a.flagged.filter(f=>f!==id):[...a.flagged,id]}));
 };
 const saveCustom=()=>{
  const title=draft.title.trim();
  if(!title)return;
  const qs=questionsFor(draft.subject);
  if(!qs.length)return;
  const custom:Program={
   id:`custom-${Date.now()}`,title,subject:draft.subject,type:draft.type,
   durationMin:draft.durationMin,published:draft.published,className:draft.className.trim()||"General",
   description:draft.type==="school-mock"?"School-organised mock examination":"School-organised digital assessment",
   questionIds:[...qs,...data.customQuestions.filter(q=>q.subject===draft.subject)].map(q=>q.id),custom:true
  };
  setData(prev=>({...prev,programs:[...prev.programs,custom]}));setEditing(false);setDraft(blankDraft());setView("manage");
 };
 const addQuestion=()=>{
  if(active||!questionDraft.prompt.trim()||questionDraft.options.some(opt=>!opt.trim()))return;
  const q:Question={id:`customq-${Date.now()}`,subject:questionDraft.subject,topic:questionDraft.topic.trim()||"General",
   prompt:questionDraft.prompt.trim(),options:questionDraft.options.map(x=>x.trim()) as Question["options"],answer:questionDraft.answer,
   explanation:"Teacher-authored original sample question."};
  setData(prev=>({...prev,customQuestions:[...prev.customQuestions,q],programs:prev.programs.map(p=>p.subject===q.subject&&(p.type==="digital"||p.type==="school-mock")?{...p,questionIds:[...p.questionIds,q.id]}:p)}));
  setQuestionDraft({subject:questionDraft.subject,topic:"General",prompt:"",options:["","","",""],answer:0});setQuestionEditing(false);
 };
 const togglePublished=(id:string)=>setData(prev=>({...prev,programs:prev.programs.map(p=>p.id===id?{...p,published:!p.published}:p)}));
 const resetCatalog=()=>{if(!window.confirm("Reset the exam programme demo, including all attempts and custom exams?"))return;localStorage.removeItem(PROGRAMS_KEY);setData(initialProgramStore());setView("catalog");setSelectedId(null);setCurrent(0);setResultAttemptId(null);};
 const goBack=()=>{if(view==="result"||view==="history")setView("catalog");else if(view==="lobby")setView("catalog");else if(view==="manage")setView("catalog");};
 const programIcon=(p:Program)=>{const Icon=typeInfo[p.type].icon;return <span className={`program-icon ${typeInfo[p.type].color}`}><Icon size={23}/></span>;};
 if(view==="running"&&active&&activeProgram){
  const asConfig={title:`${activeProgram.title} · ${active.subject}`,subject:active.subject,durationMin:activeTimed?activeProgram.durationMin:60,published:true};
  return <><ExamExperience exam={asConfig} questions={activeQuestions} attempt={active}
   current={Math.min(current,Math.max(0,activeQuestions.length-1))} remaining={secondsLeft}
   untimed={!activeTimed} onJump={setCurrent} onAnswer={answer} onFlag={flag}
   onSubmit={()=>setSubmitPrompt(true)} onExit={()=>setView("catalog")} saveNotice={notice}/>
   {submitPrompt&&<div className="program-modal-overlay"><div className="program-dialog" role="dialog" aria-modal="true" aria-labelledby="program-submit-title">
    <div className="program-dialog-title"><h2 id="program-submit-title">Submit your paper?</h2><button aria-label="Close" onClick={()=>setSubmitPrompt(false)}><X size={20}/></button></div>
    <p>Review your progress. This browser-based demonstration will grade your answers immediately.</p>
    <div className="program-submit-grid"><span><strong>{activeQuestions.filter(q=>active.answers[q.id]!==undefined).length}</strong>Answered</span><span><strong>{activeQuestions.filter(q=>active.answers[q.id]===undefined).length}</strong>Unanswered</span><span><strong>{active.flagged.length}</strong>Flagged</span></div>
    {activeQuestions.some(q=>active.answers[q.id]===undefined)&&<div className="program-jump"><strong>Jump to unanswered:</strong><div>{activeQuestions.map((q,i)=>active.answers[q.id]===undefined?<button key={q.id} onClick={()=>{setCurrent(i);setSubmitPrompt(false);}}>{i+1}</button>:null)}</div></div>}
    <div className="program-dialog-actions"><button className="program-outline" onClick={()=>setSubmitPrompt(false)}>Keep answering</button><button className="program-button" onClick={finish}>Submit answers <ArrowRight size={16}/></button></div>
   </div></div>}
  </>;
 }
 if(view==="result"&&selectedResult&&resultProgram){
  const correct=selectedResult.correct??0;
  const total=selectedResult.total??resultQuestions.length;
  const score=selectedResult.score??0;
  return <div className="program-root"><button className="program-back" onClick={goBack}><ArrowLeft size={16}/> All programmes</button>
   <section className="program-result-layout"><div className="program-result-summary">
    <span className="program-kicker"><Trophy size={15}/> EXAMINATION RESULT · DEMO</span>
    <h2>Assessment completed</h2><p>{resultProgram.title} · {selectedResult.subject}</p>
    <div className="program-score" style={{background:`conic-gradient(#2663eb ${score}%, #e6edff ${score}% 100%)`}}><div><strong>{score}%</strong><span>Overall score</span></div></div>
    <div className="program-result-metrics"><span><strong>{correct}</strong>Correct</span><span><strong>{total-correct}</strong>Incorrect</span><span><strong>{total}</strong>Questions</span></div>
    <p className="program-meta-note">Sample results are calculated locally. Real examinations require authenticated, protected result publication.</p>
    <button className="program-button" onClick={()=>{setSelectedId(resultProgram.id);setSubject(selectedResult.subject);setView("lobby");}}>Try again <RotateCcw size={17}/></button>
   </div><div className="program-result-answers"><div className="program-card-heading"><h3>Review your answers</h3><span>{correct} / {total} correct</span></div>
    {resultQuestions.map((q,index)=>{
     const selected=selectedResult.answers[q.id];const ok=selected===q.answer;
     return <article className="program-answer-review" key={q.id}><span className={`program-answer-symbol ${ok?"right":"wrong"}`}>{ok?<CheckCircle2 size={18}/>:<X size={18}/>}</span><div><strong>{index+1}. {q.prompt}</strong><p>Your answer: {selected===undefined?"Unanswered":q.options[selected]}</p><p>Correct: {q.options[q.answer]}</p><small>{q.explanation}</small></div></article>;
    })}
   </div></section>
  </div>;
 }
 if(view==="lobby"&&selectedProgram){
  const canPick=selectedProgram.type==="waec-prep"||selectedProgram.type==="neco-prep";
  const qs=findQuestions(selectedProgram,subject);
  const InfoIcon=typeInfo[selectedProgram.type].icon;
  return <div className="program-root"><button className="program-back" onClick={goBack}><ArrowLeft size={16}/> Back to programmes</button>
   <section className="program-lobby"><div className="program-lobby-main">
    <div className={`program-icon ${typeInfo[selectedProgram.type].color}`}><InfoIcon size={27}/></div>
    <span className="program-kicker">{programLabel[selectedProgram.type].toUpperCase()} · SAMPLE DEMO</span>
    <h2>{selectedProgram.title}</h2><p>{selectedProgram.description}</p>
    {canPick&&<label className="program-subject-picker">Choose a subject<select value={subject} onChange={e=>setSubject(e.target.value)}>{subjects.filter(s=>s!=="Basic Science").map(s=><option key={s}>{s}</option>)}</select></label>}
    <div className="program-lobby-stats"><span><BookOpen size={20}/><strong>{qs.length}</strong><small>Questions</small></span><span><Clock3 size={20}/><strong>{formatDuration(selectedProgram.durationMin)}</strong><small>Time limit</small></span><span><School2 size={20}/><strong>{selectedProgram.className}</strong><small>Level</small></span></div>
    <div className="program-lobby-notice"><ShieldCheck size={19}/><span>Original example questions only. WAEC and NECO are preparation categories, not official exam-board integrations or licensed past papers.</span></div>
    {role==="student"?<button className="program-button program-start" onClick={begin} disabled={qs.length===0}><Play size={18}/> Start examination <ArrowRight size={18}/></button>:<div className="program-lobby-notice"><Users size={17}/> Switch to the Student role to take this demonstration examination.</div>}
   </div><aside className="program-lobby-sidebar"><h3>What this experience shows</h3><div><CheckCircle2 size={17}/> Clear question presentation</div><div><CheckCircle2 size={17}/> Answer selection and navigation</div><div><CheckCircle2 size={17}/> {selectedProgram.type==="practice"?"Untimed learning experience":"Timed exam simulation"}</div><div><CheckCircle2 size={17}/> Automatic example scoring</div><div><CheckCircle2 size={17}/> Performance and explanations</div><hr/><p>The production school-specific system will use real accounts, a backend, secure grading, question control and verified exam scheduling.</p></aside></section>
  </div>;
 }
 if(view==="manage"&&role!=="student"){
  return <div className="program-root"><div className="program-toolbar"><button className="program-back" onClick={goBack}><ArrowLeft size={16}/> Back to programmes</button><div className="program-toolbar-actions"><button className="program-outline" disabled={!!active} onClick={()=>setQuestionEditing(true)}><BookOpenCheck size={17}/> Add sample question</button><button className="program-button" onClick={()=>setEditing(true)}><Plus size={17}/> Create school exam</button></div></div>
   <div className="program-manage-summary"><h2>School examination management</h2><p>Build custom examinations, author sample questions and control which ones appear in the student preview. Custom questions: {data.customQuestions.length}.</p></div>
   <div className="program-management-table"><div className="program-table-head"><span>EXAMINATION</span><span>TYPE</span><span>SUBJECT</span><span>STATUS</span><span>ACTION</span></div>{data.programs.map(p=><div className="program-table-row" key={p.id}><span><strong>{p.title}</strong><small>{p.className} · {formatDuration(p.durationMin)}</small></span><span>{programLabel[p.type]}</span><span>{p.subject}</span><span className={p.published?"published":"draft"}>{p.published?"Published":"Draft"}</span><span><button className="program-outline" onClick={()=>togglePublished(p.id)}>{p.published?"Unpublish":"Publish"}</button></span></div>)}</div>
   <p className="program-meta-note">These controls affect only locally saved demonstration data. Real exam publishing, roles and result release must be enforced by the backend.</p>
   {questionEditing&&<div className="program-modal-overlay"><div className="program-dialog" role="dialog" aria-modal="true" aria-labelledby="new-sample-question">
    <div className="program-dialog-title"><h2 id="new-sample-question">Add a school sample question</h2><button aria-label="Close" onClick={()=>setQuestionEditing(false)}><X size={20}/></button></div>
    <p>This question is saved only in the browser demo. In production, teachers would manage questions in a secure school question bank.</p>
    <div className="program-form"><label>Subject<select value={questionDraft.subject} onChange={e=>setQuestionDraft(v=>({...v,subject:e.target.value}))}>{subjects.map(q=><option key={q}>{q}</option>)}</select></label><label>Topic<input value={questionDraft.topic} onChange={e=>setQuestionDraft(v=>({...v,topic:e.target.value}))}/></label>
    <label className="program-full-row">Question<input value={questionDraft.prompt} onChange={e=>setQuestionDraft(v=>({...v,prompt:e.target.value}))} placeholder="Write the question here"/></label>
    {questionDraft.options.map((option,i)=><label key={i}>Option {String.fromCharCode(65+i)}<input value={option} onChange={e=>setQuestionDraft(v=>{const options=[...v.options] as typeof v.options;options[i]=e.target.value;return {...v,options};})}/></label>)}
    <label>Correct option<select value={questionDraft.answer} onChange={e=>setQuestionDraft(v=>({...v,answer:Number(e.target.value)}))}>{["A","B","C","D"].map((letter,i)=><option value={i} key={letter}>{letter}</option>)}</select></label></div>
    <div className="program-dialog-actions"><button className="program-outline" onClick={()=>setQuestionEditing(false)}>Cancel</button><button className="program-button" disabled={!questionDraft.prompt.trim()||questionDraft.options.some(x=>!x.trim())} onClick={addQuestion}><Plus size={16}/> Save question</button></div>
   </div></div>}
   {editing&&<div className="program-modal-overlay"><div className="program-dialog" role="dialog" aria-modal="true" aria-labelledby="new-exam-title">
    <div className="program-dialog-title"><h2 id="new-exam-title">Create a custom school exam</h2><button aria-label="Close" onClick={()=>setEditing(false)}><X size={20}/></button></div>
    <p>Configure a school-specific sample using the preloaded original question bank.</p>
    <div className="program-form"><label>Examination title<input value={draft.title} onChange={e=>setDraft(v=>({...v,title:e.target.value}))} placeholder="e.g. Second Term Mock — JSS 2"/></label>
     <label>Examination type<select value={draft.type} onChange={e=>setDraft(v=>({...v,type:e.target.value as typeof v.type}))}><option value="school-mock">School Mock</option><option value="digital">Digital School Exam</option></select></label>
     <label>Subject<select value={draft.subject} onChange={e=>setDraft(v=>({...v,subject:e.target.value}))}>{subjects.map(s=><option key={s}>{s}</option>)}</select></label>
     <label>Class / group<input value={draft.className} onChange={e=>setDraft(v=>({...v,className:e.target.value}))}/></label>
     <label>Duration<select value={draft.durationMin} onChange={e=>setDraft(v=>({...v,durationMin:Number(e.target.value)}))}>{[5,10,15,20,30,45,60,90,120].map(m=><option key={m} value={m}>{m} minutes</option>)}</select></label>
     <label className="program-checkbox"><input type="checkbox" checked={draft.published} onChange={e=>setDraft(v=>({...v,published:e.target.checked}))}/> Published to students</label>
    </div>
    <div className="program-dialog-actions"><button className="program-outline" onClick={()=>setEditing(false)}>Cancel</button><button className="program-button" disabled={!draft.title.trim()} onClick={saveCustom}><Save size={16}/> Save sample exam</button></div>
   </div></div>}
  </div>;
 }
 if(view==="history"){
  return <div className="program-root"><div className="program-toolbar"><button className="program-back" onClick={goBack}><ArrowLeft size={16}/> Back to programmes</button>{role!=="student"&&<button className="program-outline" onClick={()=>downloadResults(finished,data.programs)}><Download size={16}/> Export demo CSV</button>}</div><h2 className="program-page-title">Examination history</h2>
   <div className="program-management-table"><div className="program-table-head"><span>EXAMINATION</span><span>SUBJECT</span><span>DATE</span><span>SCORE</span><span>ACTION</span></div>{[...finished].reverse().map(a=><div className="program-table-row" key={a.id}><span><strong>{data.programs.find(p=>p.id===a.programId)?.title??"Archived examination"}</strong><small>{programLabel[data.programs.find(p=>p.id===a.programId)?.type??"practice"]}</small></span><span>{a.subject}</span><span>{formatDate(a.submittedAt!)}</span><span className="published">{a.score}%</span><span><button className="program-outline" onClick={()=>{setResultAttemptId(a.id);setView("result");}}>Review</button></span></div>)}{!finished.length&&<div className="program-empty">No completed exams yet. Take a sample examination to generate a report.</div>}</div>
  </div>;
 }
 return <div className="program-root"><section className="program-hero"><div><span className="program-hero-badge"><Sparkles size={14}/> NEXOLAB CBT · SCHOOL EXAMINATION SOLUTIONS</span><h2>One school. Every kind of examination.</h2><p>From everyday practice to school mocks, WAEC/NECO-style preparation and fully digital school examinations — explore what your school could offer.</p><div className="program-hero-actions">{role!=="student"&&<button className="program-hero-primary" onClick={()=>setView("manage")}><Plus size={17}/> Manage school exams</button>}<button className="program-hero-secondary" onClick={()=>setView("history")}><BarChart3 size={16}/> View exam results</button></div></div><div className="program-hero-art"><div className="program-art-sheet"><FileText size={30}/><span/><span/><span/><CheckCircle2 size={30}/></div></div></section>
  <div className="program-stats"><div><span className="stat-icon blue"><BookOpen size={20}/></span><strong>{allowedPrograms.length}</strong><small>Available programmes</small></div><div><span className="stat-icon purple"><Target size={20}/></span><strong>{totalQuestions}</strong><small>Sample question slots</small></div><div><span className="stat-icon green"><CheckCircle2 size={20}/></span><strong>{completed}</strong><small>Demo attempts completed</small></div><div><span className="stat-icon orange"><Trophy size={20}/></span><strong>{completed?`${avg}%`:"—"}</strong><small>Average demo score</small></div></div>
  {active&&<div className="program-resume"><div><Clock3 size={19}/><span><strong>Unfinished exam detected</strong><small>{data.programs.find(p=>p.id===active.programId)?.title} · Saved in this browser</small></span></div><button className="program-button" onClick={()=>setView("running")}>Resume exam <ArrowRight size={16}/></button></div>}
  <div className="program-section-heading"><div><span className="program-kicker">EXAMINATION LIBRARY</span><h2>Choose an exam experience</h2><p>Each option is configurable for a school's unique requirements.</p></div><div className="program-search"><Search size={17}/><input aria-label="Search exam programmes" placeholder="Search programmes..." value={query} onChange={e=>setQuery(e.target.value)}/></div></div>
  <div className="program-filters">{([["all","All programmes"],["practice","Practice"],["school-mock","School mocks"],["waec-prep","WAEC prep"],["neco-prep","NECO prep"],["digital","Digital exams"]] as [ProgramType|"all",string][]).map(([id,label])=><button key={id} className={filter===id?"selected":""} onClick={()=>setFilter(id)}>{label}</button>)}</div>
  <div className="program-catalog">{visiblePrograms.map(p=>{return <article className="program-card" key={p.id}><div className="program-card-top">{programIcon(p)}<span className={p.published?"program-tag":"program-tag draft"}>{p.published?"Available":"Draft"}</span></div><span className="program-card-category">{programLabel[p.type].toUpperCase()}</span><h3>{p.title}</h3><p>{p.description}</p><div className="program-card-details"><span><BookOpen size={15}/> {p.type==="waec-prep"||p.type==="neco-prep"?"3 subjects":p.subject}</span><span><Clock3 size={15}/> {formatDuration(p.durationMin)}</span><span><FileText size={15}/> {p.questionIds.length} example questions</span></div><button onClick={()=>openProgram(p)}>{role==="student"?"Explore examination":"Preview programme"} <ArrowRight size={17}/></button></article>;})}{visiblePrograms.length===0&&<div className="program-empty">No programmes match your search or filters.</div>}</div>
  <div className="program-demo-footer"><div><LockKeyhole size={22}/><span><strong>Custom-built for each school, not a shared SaaS product.</strong><small>The public demonstration uses fictional users, original sample questions and browser storage. Paid implementations require real authentication and a dedicated backend.</small></span></div><button onClick={resetCatalog}><RotateCcw size={16}/> Reset all programme demos</button></div>
 </div>;
}
