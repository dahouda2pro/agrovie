"use client";
import { useState } from "react";
import { MapPin, Mail, Phone, MessageCircle, ExternalLink } from "lucide-react";
import { PageShell, PageTitle, useLang } from "@/components/Site";

const address = "Avenue Soke, No. 20, Joli City, Commune de Manika, Kolwezi, Lualaba, Democratic Republic of the Congo";
const mapsUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(address);

export default function Contact(){
 const {lang}=useLang(); const fr=lang==="fr"; const [sent,setSent]=useState(false);
 return <PageShell>
  <PageTitle eyebrow={fr?"ÉCHANGEONS":"LET'S CONNECT"} title={fr?"Contactez AGROVIE":"Contact AGROVIE"} description={fr?"Parlez-nous de vos besoins, de vos produits ou d'une opportunité de partenariat.":"Tell us about your needs, products or a potential partnership."}/>
  <section className="section"><div className="container split">
   <div>
    <h2>{fr?"Nous sommes à votre écoute.":"We would love to hear from you."}</h2>
    <p style={{color:"var(--muted)",lineHeight:1.8}}>{fr?"Contactez notre équipe pour toute demande d'information, commande ou partenariat.":"Contact our team for enquiries, orders or partnership opportunities."}</p>
    <div className="contact-details">
     <p><MapPin size={19} color="#36784a" style={{verticalAlign:"middle",marginRight:8}}/><strong>{fr?"Adresse":"Address"}</strong><br/>{fr?"Avenue Soke, No. 20, Joli City, Commune de Manika, Kolwezi, Lualaba, RDC":"Avenue Soke, No. 20, Joli City, Manika Commune, Kolwezi, Lualaba, DRC"}<br/><a href={mapsUrl} target="_blank" rel="noreferrer" style={{color:"var(--green)",fontWeight:700}}>{fr?"Voir l'itinéraire":"Get directions"} <ExternalLink size={14} style={{verticalAlign:"middle"}}/></a></p>
     <p><Mail size={18} color="#36784a" style={{verticalAlign:"middle",marginRight:8}}/><strong>Email</strong><br/><a href="mailto:dahouda@agrovie.org">dahouda@agrovie.org</a></p>
     <p><Phone size={18} color="#36784a" style={{verticalAlign:"middle",marginRight:8}}/><strong>{fr?"Téléphone":"Phone"}</strong><br/><a href="tel:+243999787654">+243 999 787 654</a></p>
     <p><MessageCircle size={18} color="#36784a" style={{verticalAlign:"middle",marginRight:8}}/><strong>WhatsApp</strong><br/><a href="https://wa.me/243999787654" target="_blank" rel="noreferrer">+243 999 787 654</a></p>
    </div>
    <div style={{marginTop:25,borderRadius:14,overflow:"hidden",border:"1px solid var(--line)"}}>
     <iframe title="AGROVIE location map" src={"https://www.google.com/maps?q="+encodeURIComponent(address)+"&output=embed"} width="100%" height="300" style={{border:0,display:"block"}} loading="lazy" referrerPolicy="no-referrer-when-downgrade"/>
    </div>
    <p style={{fontSize:12,color:"var(--muted)"}}>{fr?"La carte affiche une recherche de l'adresse fournie. Vérifiez le repère exact avant publication.":"The map displays a search for the supplied address. Please verify the exact pin before publishing."}</p>
   </div>
   <div>
    {sent&&<div className="notice" style={{marginBottom:16}}>{fr?"Démo uniquement : votre message n'a pas été envoyé. Connectez un service de messagerie avant le lancement.":"Demo only: your message has not been sent. Connect an email/API service before launch."}</div>}
    <form className="form" onSubmit={e=>{e.preventDefault();setSent(true)}}>
     <div className="field"><label>{fr?"Nom complet":"Full name"}</label><input required placeholder="Jane Doe"/></div>
     <div className="field"><label>Email</label><input required type="email" placeholder="name@example.com"/></div>
     <div className="field"><label>{fr?"Sujet":"Subject"}</label><select><option>{fr?"Demande d'information":"General enquiry"}</option><option>Partenariat / Partnership</option><option>Commande / Order</option></select></div>
     <div className="field"><label>{fr?"Message":"Message"}</label><textarea required placeholder={fr?"Votre message...":"Your message..."}/></div>
     <button className="btn">{fr?"Préparer le message":"Submit enquiry"}</button>
    </form>
   </div>
  </div></section>
 </PageShell>;
}
