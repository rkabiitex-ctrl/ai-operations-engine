(()=> {
 "use strict";
 const gate=document.getElementById("vextAuthGate");
 const form=document.getElementById("vextAuthForm");
 const email=document.getElementById("vextAuthEmail");
 const password=document.getElementById("vextAuthPassword");
 const message=document.getElementById("vextAuthMessage");
 const submit=document.getElementById("vextAuthSubmit");
 const card=document.getElementById("vextAuthCard");
 const get=id=>document.getElementById(id);
 let mode="signin";
 let client=null;

 function say(text,bad=false){
  if(!message)return;
  message.textContent=text;
  message.style.color=bad?"#ffaaa5":"#9de7d3";
 }
 function setMode(next){
  mode=next;
  const signup=mode==="signup";
  if(get("vextAuthHeading"))get("vextAuthHeading").textContent=signup?"Create your account":"Welcome back";
  if(get("vextAuthIntro"))get("vextAuthIntro").textContent=signup?"Create a secure account to access your VEXT AI workspace.":"Sign in to access your VEXT AI workspace.";
  if(submit)submit.textContent=signup?"Create account":"Sign in";
  if(get("vextAuthSwitchText"))get("vextAuthSwitchText").textContent=signup?"Already have an account?":"New to VEXT AI?";
  if(get("vextAuthSwitch"))get("vextAuthSwitch").textContent=signup?"Sign in":"Create an account";
  if(get("vextAuthForgot"))get("vextAuthForgot").hidden=signup;
  if(password)password.autocomplete=signup?"new-password":"current-password";
  say("");
 }
 function openAuth(next){
  setMode(next);
  card?.classList.add("vext-auth-visible");
  window.setTimeout(()=>email?.focus(),80);
 }
 function showUser(user){
  let box=get("vextAuthActions");
  if(!box){
   box=document.createElement("div");
   box.id="vextAuthActions";
   document.querySelector(".top-actions")?.appendChild(box);
  }
  if(!box)return;
  box.replaceChildren();
  const who=document.createElement("span");
  who.id="vextAuthUser";
  who.textContent=user.email||"Signed in";
  const out=document.createElement("button");
  out.id="vextAuthLogout";
  out.type="button";
  out.textContent="Sign out";
  out.onclick=async()=>{
   if(!client)return;
   const {error}=await client.auth.signOut();
   if(error)alert(error.message);
  };
  box.append(who,out);
 }
 window.vextGetAccessToken=async function(){
  if(!client)throw new Error("Authentication service is unavailable. Please refresh and try again.");
  const {data,error}=await client.auth.getSession();
  if(error)throw error;
  if(!data.session?.access_token)throw new Error("Your session has expired. Please sign in again.");
  return data.session.access_token;
 };
 async function apply(session){
  if(session){
   if(gate)gate.hidden=false;
   showUser(session.user);
   try{
    await window.vextActivateUserData?.(session.user);
    if(gate)gate.hidden=true;
   }catch(error){
    if(gate)gate.hidden=false;
    say("Could not load your secure workspace: "+(error.message||"Please refresh and try again."),true);
   }
  }else{
   window.vextDeactivateUserData?.();
   if(gate)gate.hidden=false;
   get("vextAuthActions")?.remove();
  }
 }

 document.querySelectorAll("[data-vext-action]").forEach(button=>{
  button.addEventListener("click",()=>{
   const action=button.getAttribute("data-vext-action");
   openAuth(action==="signup"?"signup":"signin");
  });
 });
 get("vextAuthSwitch")?.addEventListener("click",()=>setMode(mode==="signin"?"signup":"signin"));

 if(form)form.onsubmit=async event=>{
  event.preventDefault();
  if(!client){say("Authentication service is unavailable. Please refresh and try again.",true);return;}
  submit.disabled=true;
  submit.textContent=mode==="signup"?"Creating account…":"Signing in…";
  say("");
  try{
   let result;
   if(mode==="signup"){
    result=await client.auth.signUp({email:email.value.trim(),password:password.value,options:{emailRedirectTo:location.origin+location.pathname}});
    if(result.error)throw result.error;
    say(result.data.session?"Account created. Opening workspace…":"Account created. Check your email and confirm your address before signing in.");
   }else{
    result=await client.auth.signInWithPassword({email:email.value.trim(),password:password.value});
    if(result.error)throw result.error;
    say("Signed in successfully.");
   }
  }catch(error){say(error.message||"Please try again.",true)}
  finally{submit.disabled=false;submit.textContent=mode==="signup"?"Create account":"Sign in"}
 };
 get("vextAuthForgot")?.addEventListener("click",async()=>{
  const mail=email?.value.trim();
  if(!mail){say("Enter your email address first.",true);email?.focus();return}
  if(!client){say("Authentication service is unavailable. Please refresh and try again.",true);return}
  say("Sending reset email…");
  const {error}=await client.auth.resetPasswordForEmail(mail,{redirectTo:location.origin+location.pathname});
  say(error?error.message:"If an account exists, a password reset email has been sent.",!!error);
 });

 if(get("landingYear"))get("landingYear").textContent=new Date().getFullYear();
 document.addEventListener("keydown",event=>{
  if(event.key==="Escape")card?.classList.remove("vext-auth-visible");
 });

 if(window.supabase?.createClient){
  client=window.supabase.createClient("https://nakydtwssxlbtpocxmwh.supabase.co","sb_publishable_jOxJl50SORuiYbTZ2Gq7yw_KiySZ56e");
  client.auth.onAuthStateChange((_event,session)=>{void apply(session)});
  client.auth.getSession().then(({data,error})=>{
   if(error)say(error.message,true);
   void apply(data?.session||null);
  }).catch(error=>say(error.message||"Could not check your sign-in session.",true));
 }else{
  say("Authentication service could not load. Please refresh and try again.",true);
 }
})();