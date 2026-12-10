"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { authRequest, saveAuth } from "@/lib/auth";
const roles=[{v:"buyer",t:"Buyer/Tenant"},{v:"owner",t:"Owner/Seller"},{v:"provider",t:"Service Provider"}];
export default function LoginPage(){
 const router=useRouter();const [identifier,setIdentifier]=useState("");const [password,setPassword]=useState("");const [role,setRole]=useState("buyer");const [show,setShow]=useState(false);const [error,setError]=useState("");const [busy,setBusy]=useState(false);
 async function submit(e:React.FormEvent){e.preventDefault();setError("");setBusy(true);try{const data=await authRequest<any>("login/",{identifier,password});if(data.user.role!==role){setError(`This account is registered as ${roles.find(r=>r.v===data.user.role)?.t||data.user.role}. Please select the correct account type.`);return;}saveAuth(data);
router.push("/");}catch(err){setError(err instanceof Error?err.message:"Login failed.");}finally{setBusy(false);}}
 const input="mt-2 w-full rounded-lg border border-homiq-line px-4 py-3 text-sm outline-none focus:border-homiq-forest";
 return <div className="flex items-center justify-center px-6 py-20"><div className="w-full max-w-md rounded-card border border-homiq-line bg-white p-8 shadow-card md:p-10"><h1 className="text-center font-display text-2xl font-semibold text-homiq-ink">Welcome to HomiQ</h1><p className="mt-2 text-center text-sm text-homiq-muted">Enter your credentials to access your smart real estate suite.</p>
 <form className="mt-8 space-y-5" onSubmit={submit}>{error&&<p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
 <div><label className="text-xs font-semibold uppercase tracking-wide text-homiq-muted">Select account type</label><div className="mt-2 grid grid-cols-3 gap-2">{roles.map(r=><button type="button" key={r.v} onClick={()=>setRole(r.v)} className={`rounded-lg border px-2 py-2 text-xs font-semibold ${role===r.v?"border-homiq-forest bg-homiq-forest text-white":"border-homiq-line text-homiq-ink/80"}`}>{r.t}</button>)}</div></div>
 <label className="block text-xs font-semibold uppercase tracking-wide text-homiq-muted">Email address or phone number<input required value={identifier} onChange={e=>setIdentifier(e.target.value)} className={input} placeholder="name@domain.com or +91..."/></label>
 <div><label className="text-xs font-semibold uppercase tracking-wide text-homiq-muted">Password</label><div className="relative"><input required type={show?"text":"password"} value={password} onChange={e=>setPassword(e.target.value)} className={input} placeholder="Your password"/><button type="button" onClick={()=>setShow(!show)} aria-label="Toggle password visibility" className="absolute right-4 top-1/2 -translate-y-1/2 text-homiq-muted">{show?<EyeOff size={16}/>:<Eye size={16}/>}</button></div></div>
 <div className="flex justify-end text-sm"><Link href="/forgot-password" className="font-semibold text-homiq-forest">Forgot Password?</Link></div>
 <button disabled={busy} className="w-full rounded-lg bg-homiq-forest py-3 text-sm font-semibold text-white hover:bg-homiq-forestlight disabled:opacity-60">{busy?"Logging in...":"Login"}</button></form><p className="mt-6 text-center text-sm text-homiq-muted">New to our ecosystem? <Link href="/signup" className="font-semibold text-homiq-forest">Create Account</Link></p>
 </div></div>;
}
