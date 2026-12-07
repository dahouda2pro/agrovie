"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ShoppingBag, Menu, Leaf } from "lucide-react";

export type Lang = "fr" | "en";
export function useLang() {
 const [lang,setLang] = useState<Lang>("fr");
 useEffect(()=>{
  const v=localStorage.getItem("agrovie-lang");if(v==="en"||v==="fr")setLang(v);
  const sync=(e:Event)=>{const next=(e as CustomEvent<Lang>).detail;if(next==="en"||next==="fr")setLang(next)};
  window.addEventListener("agrovie-language",sync);
  return ()=>window.removeEventListener("agrovie-language",sync);
 },[]);
 function change(v:Lang){setLang(v);localStorage.setItem("agrovie-lang",v);window.dispatchEvent(new CustomEvent("agrovie-language",{detail:v}))}
 return {lang,change};
}
const nav = {
 fr:[["Accueil","/"],["À propos","/#about"],["Produits","/products/"],["Services","/services/"],["Actualités","/news/"],["Contact","/contact/"]],
 en:[["Home","/"],["About","/#about"],["Products","/products/"],["Services","/services/"],["News","/news/"],["Contact","/contact/"]]
};
export function Header(){
 const path=usePathname(); const {lang,change}=useLang(); const [open,setOpen]=useState(false);
 return <><div className="topbar"><div className="container topbar-inner"><span>{lang==="fr"?"Cultiver aujourd'hui, nourrir demain.":"Growing today, feeding tomorrow."}</span><span>Agrovie · Agriculture & Agribusiness</span></div></div>
 <header className="header"><div className="container nav"><Link href="/" className="brand"><span className="brand-mark"><Leaf size={23}/></span>AGROVIE</Link>
 <nav className="navlinks">{nav[lang].map(([n,u])=><Link className={path===u?"active":""} key={u} href={u}>{n}</Link>)}</nav>
 <div className="nav-actions"><button className="lang" onClick={()=>change(lang==="fr"?"en":"fr")}>{lang==="fr"?"EN":"FR"}</button><Link className="icon-btn" href="/cart/" aria-label="Cart"><ShoppingBag size={18}/></Link><Link className="btn" href="/products/">{lang==="fr"?"Commander":"Shop now"}</Link><button className="icon-btn mobile-menu" onClick={()=>setOpen(!open)} aria-label="Menu"><Menu size={19}/></button></div></div>
 {open&&<div className="container" style={{paddingBottom:18,display:"grid",gap:12}}>{nav[lang].map(([n,u])=><Link key={u} href={u} onClick={()=>setOpen(false)}>{n}</Link>)}</div>}</header></>;
}
export function Footer(){const {lang}=useLang();return <footer className="footer"><div className="container"><div className="footer-grid"><div><Link href="/" className="brand" style={{color:"white"}}><span className="brand-mark" style={{background:"#6d9657"}}><Leaf size={22}/></span>AGROVIE</Link><p>{lang==="fr"?"Des solutions agricoles pour une chaîne de valeur durable et prospère.":"Agricultural solutions for a sustainable and prosperous value chain."}</p></div><div><h4>{lang==="fr"?"Navigation":"Explore"}</h4><p><Link href="/products/">{lang==="fr"?"Produits":"Products"}</Link><br/><Link href="/services/">{lang==="fr"?"Services":"Services"}</Link><br/><Link href="/news/">{lang==="fr"?"Actualités":"News"}</Link></p></div><div><h4>{lang==="fr"?"Entreprise":"Company"}</h4><p><Link href="/#about">{lang==="fr"?"À propos":"About us"}</Link><br/><Link href="/contact/">{lang==="fr"?"Contact":"Contact"}</Link></p></div><div><h4>{lang==="fr"?"Nous contacter":"Get in touch"}</h4><p><a href="mailto:dahouda@agrovie.org">dahouda@agrovie.org</a><br/><a href="tel:+243999787654">+243 999 787 654</a><br/><a href="https://wa.me/243999787654" target="_blank" rel="noreferrer">WhatsApp</a><br/>{lang==="fr"?"Avenue Soke, No. 20, Joli City, Commune de Manika, Kolwezi, Lualaba, RDC":"Avenue Soke, No. 20, Joli City, Manika Commune, Kolwezi, Lualaba, DRC"}</p></div></div><div className="footer-bottom">© {new Date().getFullYear()} AGROVIE. {lang==="fr"?"Tous droits réservés.":"All rights reserved."}</div></div></footer>}
export function PageShell({children}:{children:React.ReactNode}){return <><Header/>{children}<Footer/></>}
export function PageTitle({eyebrow,title,description}:{eyebrow:string,title:string,description:string}){return <section className="page-hero"><div className="container"><div className="kicker">{eyebrow}</div><h1 style={{fontSize:"clamp(36px,5vw,52px)",color:"var(--green)"}}>{title}</h1><p>{description}</p></div></section>}
