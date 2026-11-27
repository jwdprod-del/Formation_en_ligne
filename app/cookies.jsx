'use client'
import {useEffect,useState} from 'react'
export default function Cookies(){
 const [open,setOpen]=useState(false)
 useEffect(()=>{const button=document.getElementById('cookie-settings');const show=()=>setOpen(true);button?.addEventListener('click',show);if(!document.cookie.split('; ').some(entry=>entry.startsWith('consent_v1=')))show();return()=>button?.removeEventListener('click',show)},[])
 function choose(value){document.cookie='consent_v1='+value+'; Path=/; Max-Age=15552000; SameSite=Lax'+(location.protocol==='https:'?'; Secure':'');setOpen(false)}
 if(!open)return null
 return <aside aria-label="Préférences cookies" className="consent"><strong>Vos préférences cookies</strong><p>Nous mémorisons votre choix pendant six mois. Aucun traceur facultatif n’est actuellement installé.</p><button onClick={()=>choose('reject')}>Tout refuser</button> <button onClick={()=>choose('accept')}>Tout accepter</button> <a href="/cookies">En savoir plus</a></aside>
}