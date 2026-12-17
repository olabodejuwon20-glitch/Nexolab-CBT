import { useEffect, useState } from "react";
import "./exam.css";
import {
 ArrowLeft, ArrowRight, Check, CheckCircle2, ChevronDown, Flag, Keyboard,
 LayoutGrid, ListChecks, LockKeyhole, Menu, ShieldCheck, X
} from "lucide-react";
import type { Attempt, ExamConfig, Question } from "../data";

type Props = {
 exam:ExamConfig; questions:Question[]; attempt:Attempt; current:number;
 remaining:number; untimed?:boolean; onJump:(index:number)=>void; onAnswer:(index:number)=>void;
 onFlag:()=>void; onSubmit:()=>void; onExit:()=>void; saveNotice:string;
};
function format(seconds:number){return `${Math.floor(seconds/60).toString().padStart(2,"0")}:${(seconds%60).toString().padStart(2,"0")}`;}
export default function ExamExperience({
 exam,questions,attempt,current,remaining,untimed=false,onJump,onAnswer,onFlag,onSubmit,onExit,saveNotice
}:Props){
 const [paletteOpen,setPaletteOpen]=useState(false);
 const [showHelp,setShowHelp]=useState(false);
 const active=questions[current];
 const answered=questions.filter(q=>attempt.answers[q.id]!==undefined).length;
 const percent=questions.length?Math.round((answered/questions.length)*100):0;
 const total=exam.durationMin*60;
 const timerPercent=Math.max(0,Math.min(100,(remaining/Math.max(total,1))*100));
 const timerTone=untimed?"normal":remaining<=60?"danger":remaining<=300?"warning":"normal";
 useEffect(()=>{
  const onKey=(e:KeyboardEvent)=>{
   const target=e.target as HTMLElement|null;
   if(e.altKey||e.ctrlKey||e.metaKey||target?.closest("input,textarea,select,[contenteditable='true']")||document.querySelector('[role="dialog"]'))return;
   const key=e.key.toLowerCase();
   if(["a","b","c","d"].includes(key)&&active&&(remaining>0||untimed)){e.preventDefault();onAnswer(key.charCodeAt(0)-97);}
   else if(key==="arrowright"){e.preventDefault();onJump(Math.min(current+1,questions.length-1));}
   else if(key==="arrowleft"){e.preventDefault();onJump(Math.max(0,current-1));}
   else if(key==="f"&&active){e.preventDefault();onFlag();}
  };
  document.addEventListener("keydown",onKey);
  return ()=>document.removeEventListener("keydown",onKey);
 },[current,questions.length,active,remaining,untimed,onAnswer,onJump,onFlag]);
 if(!active)return <section className="cbt-empty">No questions are available in this demonstration.</section>;
 const questionButton=(q:Question,index:number)=> {
  const isAnswered=attempt.answers[q.id]!==undefined;
  const flagged=attempt.flagged.includes(q.id);
  return <button key={q.id} type="button" aria-label={`Question ${index+1}${isAnswered?", answered":""}${flagged?", flagged":""}`}
   aria-current={current===index?"step":undefined}
   className={`cbt-palette-number ${isAnswered?"is-answered":""} ${current===index?"is-current":""} ${flagged?"is-flagged":""}`}
   onClick={()=>{onJump(index);setPaletteOpen(false);}}>
    {index+1}{flagged&&<span className="cbt-flag-dot"/>}
  </button>;
 };
 return <div className="cbt-experience">
  <header className="cbt-command-bar">
   <div className="cbt-command-left">
    <button type="button" className="cbt-back" onClick={onExit} aria-label="Leave examination view; progress will remain saved"><ArrowLeft size={17}/><span>Exit view</span></button>
    <span className="cbt-header-separator"/>
    <div className="cbt-title-group"><span className="cbt-overline">HORIZON ACADEMY <span>· STUDENT EXAM</span></span><strong>{exam.title}</strong></div>
   </div>
   <div className="cbt-command-right">
    <div className="cbt-save-chip"><CheckCircle2 size={15}/><span>Saved in browser</span></div>
    <div className={`cbt-timer ${timerTone}`} role="timer" aria-label={untimed?"Untimed practice":`${format(remaining)} remaining`}>
     <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="20" className="timer-base"/><circle cx="24" cy="24" r="20" className="timer-value" style={{strokeDasharray:125.66,strokeDashoffset:125.66*(1-timerPercent/100)}}/></svg>
     <div><small>{untimed?"PRACTICE MODE":"TIME LEFT"}</small><strong>{untimed?"Untimed":format(remaining)}</strong></div>
    </div>
    <button type="button" className="cbt-submit" onClick={onSubmit}>Submit paper <ArrowRight size={17}/></button>
   </div>
  </header>
  <div className="cbt-progress-strip"><div style={{width:`${percent}%`}}/><span>{answered} of {questions.length} answered</span></div>
  <div className="cbt-workspace">
   <div className="cbt-main-panel">
    <div className="cbt-context-row">
     <div className="cbt-context"><span className="cbt-context-badge"><ListChecks size={16}/> ASSESSMENT IN PROGRESS</span><span>Basic Science</span><span className="cbt-context-divider"/> <span>JSS 2A</span></div>
     <button type="button" className="cbt-mobile-palette" onClick={()=>setPaletteOpen(true)}><LayoutGrid size={17}/> Questions <span>{current+1}/{questions.length}</span></button>
    </div>
    <div className="cbt-question-surface">
     <div className="cbt-question-header">
      <div><span className="cbt-question-counter">QUESTION {String(current+1).padStart(2,"0")} <em>/ {String(questions.length).padStart(2,"0")}</em></span><span className="cbt-topic">{active.topic} · 1 mark</span></div>
      <button type="button" className={`cbt-flag-action ${attempt.flagged.includes(active.id)?"active":""}`} onClick={onFlag}><Flag size={17}/>{attempt.flagged.includes(active.id)?"Flagged for review":"Flag for review"}</button>
     </div>
     <h2 className="cbt-prompt">{active.prompt}</h2>
     <div className="cbt-answer-heading">SELECT ONE ANSWER</div>
     <div className="cbt-option-grid" role="group" aria-label="Answer options">{active.options.map((option,index)=>{
      const selected=attempt.answers[active.id]===index;
      return <button type="button" key={index} className={`cbt-option ${selected?"selected":""}`} aria-pressed={selected} onClick={()=>onAnswer(index)}>
       <span className="cbt-option-key">{String.fromCharCode(65+index)}</span>
       <span className="cbt-option-copy">{option}</span>
       <span className="cbt-option-check">{selected?<Check size={18}/>:null}</span>
      </button>;
     })}</div>
     <div className="cbt-key-hint"><Keyboard size={15}/> Keyboard: <kbd>A</kbd>–<kbd>D</kbd> to answer · <kbd>←</kbd> <kbd>→</kbd> navigate · <kbd>F</kbd> flag</div>
    </div>
    <div className="cbt-bottom-bar">
     <button type="button" className="cbt-step-btn prev" disabled={current===0} onClick={()=>onJump(Math.max(0,current-1))}><ArrowLeft size={18}/> Previous</button>
     <div className="cbt-status"><CheckCircle2 size={15}/><span>{saveNotice}</span></div>
     {current===questions.length-1?
      <button type="button" className="cbt-step-btn next" onClick={onSubmit}>Review & submit <CheckCircle2 size={17}/></button>:
      <button type="button" className="cbt-step-btn next" onClick={()=>onJump(Math.min(questions.length-1,current+1))}>Next question <ArrowRight size={18}/></button>}
    </div>
    <button type="button" className="cbt-help-toggle" onClick={()=>setShowHelp(!showHelp)}><Keyboard size={15}/> {showHelp?"Hide":"Show"} keyboard guide <ChevronDown size={14}/></button>
    {showHelp&&<div className="cbt-help-info">Use A, B, C or D to select an option, the left and right arrow keys to navigate questions, and F to flag an item for review. These shortcuts only work inside the demo examination screen.</div>}
   </div>
   <aside className={`cbt-navigator ${paletteOpen?"cbt-navigator-open":""}`} aria-label="Question navigator">
    <div className="cbt-navigator-header"><div><span className="cbt-navigator-kicker">EXAM OVERVIEW</span><h3>Question navigator</h3><p>Jump to any question</p></div><button type="button" className="cbt-close-palette" aria-label="Close navigator" onClick={()=>setPaletteOpen(false)}><X size={19}/></button></div>
    <div className="cbt-completion"><div><strong>Completion</strong><span>{percent}%</span></div><div className="cbt-completion-track"><div style={{width:`${percent}%`}}/></div></div>
    <div className="cbt-palette-grid">{questions.map(questionButton)}</div>
    <div className="cbt-palette-key"><span><i className="answered"/>Answered</span><span><i className="unanswered"/>Unanswered</span><span><i className="flagged"/>Flagged</span></div>
    <div className="cbt-side-summary"><div><CheckCircle2 size={17}/> Answered <strong>{answered}</strong></div><div><Menu size={17}/> Remaining <strong>{questions.length-answered}</strong></div><div><Flag size={17}/> Flagged <strong>{attempt.flagged.length}</strong></div></div>
    <div className="cbt-side-note"><ShieldCheck size={19}/><div><strong>Demonstration mode</strong><span>Your answers are stored locally in this browser. Real exams require a secure backend.</span></div></div>
    <button type="button" className="cbt-review-button" onClick={()=>{setPaletteOpen(false);onSubmit();}}><LockKeyhole size={16}/> Review & submit paper</button>
   </aside>
  </div>
  {paletteOpen&&<button className="cbt-palette-scrim" onClick={()=>setPaletteOpen(false)} aria-label="Close question navigator"/>}
 </div>;
}
